using System.ComponentModel.DataAnnotations;

namespace ZeroPou.Models;

public record RegisterRequest(
    [Required, EmailAddress, MaxLength(254)] string Email,
    [Required, StringLength(256, MinimumLength = 8)] string Password,
    [Required, MaxLength(100)] string Nom,
    [Required, MaxLength(100)] string Prenom,
    [MaxLength(40)] string? Telephone,
    [MaxLength(250)] string? Street,
    [MaxLength(20)] string? PostalCode,
    [MaxLength(100)] string? City,
    [MaxLength(100)] string? Country);

public record LoginRequest(
    [Required, EmailAddress, MaxLength(254)] string Email,
    [Required, MaxLength(256)] string Password);
