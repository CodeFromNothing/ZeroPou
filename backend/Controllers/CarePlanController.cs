using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZeroPou.Database;
using ZeroPou.Models;
using ZeroPou.Services;

namespace ZeroPou.Controllers;

[ApiController, Authorize, Route("api/plan"), ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
public class CarePlanController(AppDbContext db, CarePlanService service) : ControllerBase
{
    private Guid Account => Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet]
    public async Task<IActionResult> Get() => Ok(service.View(await db.CarePlans.FindAsync(Account)));

    [HttpPost, Consumes("application/json")]
    public async Task<IActionResult> Start(StartPlan input)
    {
        if (!service.Valid(input)) return BadRequest();
        if (await db.CarePlans.FindAsync(Account) != null) return Conflict();
        var plan = new CarePlan
        {
            UserId = Account, Product = input.Product, Ingredient = input.Ingredient,
            Start = input.Start, RepeatDay = input.RepeatDay
        };
        db.CarePlans.Add(plan);
        try { await db.SaveChangesAsync(); }
        catch (DbUpdateException e) when (e.InnerException is Microsoft.Data.Sqlite.SqliteException { SqliteErrorCode: 19 })
        { return Conflict(); }
        return Ok(service.View(plan));
    }

    [HttpPut("step"), Consumes("application/json")]
    public async Task<IActionResult> Check(CheckStep input)
    {
        var plan = await db.CarePlans.FindAsync(Account);
        if (plan == null || plan.Version != input.Version) return Conflict();
        if (!CarePlanService.Steps(plan).Any(s => s.Day == input.Day) ||
            plan.Start.AddDays(input.Day) > service.Today) return BadRequest();
        plan.Completed.Remove(input.Day);
        if (input.Done) plan.Completed.Add(input.Day);
        plan.Version = Guid.NewGuid();
        return await Save(plan);
    }

    [HttpPost("reset"), Consumes("application/json")]
    public async Task<IActionResult> Reset([FromBody] Guid version)
    {
        var plan = await db.CarePlans.FindAsync(Account);
        if (plan == null || plan.Version != version) return Conflict();
        db.CarePlans.Remove(plan);
        return await Save(null);
    }

    private async Task<IActionResult> Save(CarePlan? plan)
    {
        try { await db.SaveChangesAsync(); }
        catch (DbUpdateConcurrencyException) { return Conflict(); }
        return Ok(service.View(plan));
    }
}
