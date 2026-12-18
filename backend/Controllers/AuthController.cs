using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ZeroPou.Models;
using ZeroPou.Services;

namespace ZeroPou.Controllers;

[ApiController, Route("api"), ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
public class AuthController(AuthService auth) : ControllerBase
{
    [HttpPost("register"), Consumes("application/json")]
    public async Task<IActionResult> Register(RegisterRequest request) =>
        await auth.Register(request) ? StatusCode(201) : Conflict();

    [HttpPost("login"), Consumes("application/json")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var user = await auth.Verify(request);
        if (user is null) return Unauthorized();
        var identity = new ClaimsIdentity(
            [new Claim(ClaimTypes.NameIdentifier, user.Id.ToString())],
            CookieAuthenticationDefaults.AuthenticationScheme);
        await HttpContext.SignInAsync(new ClaimsPrincipal(identity));
        return Ok(new { user.Prenom });
    }

    [Authorize, HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        if (!Guid.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id))
            return Unauthorized();
        var user = await auth.Find(id);
        return user is null ? Unauthorized() : Ok(new { user.Prenom });
    }

    [Authorize, HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        if (!Request.HasJsonContentType()) return StatusCode(415);
        await HttpContext.SignOutAsync();
        return NoContent();
    }
}
