using ZeroPou.Models;

namespace ZeroPou.Services;

public record Step(int Day, string Title, string Detail);

public class CarePlanService
{
    private static readonly TimeZoneInfo Paris = TimeZoneInfo.FindSystemTimeZoneById("Europe/Paris");
    public DateOnly Today { get; } = DateOnly.FromDateTime(TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, Paris));

    public bool Valid(StartPlan input) =>
        input.Confirmed && input.Start >= Today.AddDays(-12) && input.Start <= Today &&
        input.RepeatDay is 0 or 7 or 8 or 9 or 10 &&
        input.Product is "Pouxit" or "Paranix" or "Altopou" or "Item" or "Nix" or "Para Spécial Poux" or "Pyreflor" or "Spray-Pax" or "Autre" &&
        input.Ingredient is "Diméticone" or "Pyréthrinoïdes";

    public static IEnumerable<Step> Steps(CarePlan plan)
    {
        yield return new(0, "Premier soin", "Confirmez le soin déjà réalisé. Pensez aux peignes, aux serviettes et aux taies d’oreiller.");
        if (plan.RepeatDay == 0)
            yield return new(1, "Contrôle du lendemain", "Vérifiez les cheveux au peigne fin et consultez la notice en cas de doute.");
        yield return new(2, "Contrôle au peigne fin", "Examinez les cheveux, notamment la nuque et derrière les oreilles. Si des poux vivants persistent, demandez conseil au pharmacien.");
        yield return new(3, "Surveillance", "Les prochains jours, surveillez les démangeaisons et vérifiez les cheveux au peigne fin si besoin.");
        if (plan.RepeatDay > 0)
        {
            yield return new(plan.RepeatDay, "Deuxième soin prévu", "Date renseignée d’après votre notice. Vérifiez ses consignes avant toute application. En cas de retard, demandez conseil au pharmacien.");
            yield return new(plan.RepeatDay + 1, "Contrôle après le soin", "Si le deuxième soin a bien eu lieu hier, passez le peigne fin pour contrôler les cheveux.");
        }
        if (plan.Ingredient == "Diméticone" && plan.RepeatDay is not (9 or 10))
            yield return new(10, "Point de surveillance", "Faites le point au peigne fin et vérifiez la durée de surveillance prévue sur votre notice.");
        yield return new(12, "Dernier contrôle", "Examinez les cheveux au peigne fin. En cas de doute ou si vous trouvez encore des poux vivants, consultez votre médecin.");
    }

    public object View(CarePlan? plan) => new
    {
        Today,
        Plan = plan == null ? null : new
        {
            plan.Product, plan.Ingredient, plan.Start, plan.Version,
            Steps = Steps(plan).Select(s => new
            {
                s.Day, s.Title, s.Detail, Date = plan.Start.AddDays(s.Day),
                Available = plan.Start.AddDays(s.Day) <= Today, Done = plan.Completed.Contains(s.Day)
            })
        }
    };
}
