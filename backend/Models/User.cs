namespace ZeroPou.Models;

public class User
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Email { get; set; }
    public required string Nom { get; set; }
    public required string Prenom { get; set; }
    public string PasswordHash { get; set; } = "";
    public string? Telephone { get; set; }
    public string? Street { get; set; }
    public string? PostalCode { get; set; }
    public string? City { get; set; }
    public string? Country { get; set; }
}
