namespace ZeroPou.Models;

public class CarePlan
{
    public Guid UserId { get; set; }
    public required string Product { get; set; }
    public required string Ingredient { get; set; }
    public DateOnly Start { get; set; }
    public int RepeatDay { get; set; }
    public List<int> Completed { get; set; } = [];
    public Guid Version { get; set; } = Guid.NewGuid();
}

public record StartPlan(string Product, string Ingredient, DateOnly Start, int RepeatDay, bool Confirmed);
public record CheckStep(int Day, bool Done, Guid Version);
