using Microsoft.AspNetCore.Identity;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using ZeroPou.Database;
using ZeroPou.Models;

namespace ZeroPou.Services;

public class AuthService(AppDbContext db, IPasswordHasher<User> hasher)
{
    private static string Normalize(string email) => email.Trim().ToLowerInvariant();

    public async Task<bool> Register(RegisterRequest request)
    {
        var user = new User
        {
            Email = Normalize(request.Email), Nom = request.Nom.Trim(), Prenom = request.Prenom.Trim(),
            Telephone = request.Telephone, Street = request.Street, PostalCode = request.PostalCode,
            City = request.City, Country = request.Country
        };
        user.PasswordHash = hasher.HashPassword(user, request.Password);
        db.Users.Add(user);
        try
        {
            await db.SaveChangesAsync();
            return true;
        }
        catch (DbUpdateException ex) when (ex.InnerException is SqliteException { SqliteExtendedErrorCode: 2067 })
        {
            return false;
        }
    }

    public async Task<User?> Verify(LoginRequest request)
    {
        var email = Normalize(request.Email);
        var user = await db.Users.SingleOrDefaultAsync(u => u.Email == email);
        if (user is null) return null;
        var result = hasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        if (result == PasswordVerificationResult.Failed) return null;
        if (result == PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = hasher.HashPassword(user, request.Password);
            await db.SaveChangesAsync();
        }
        return user;
    }

    public Task<User?> Find(Guid id) => db.Users.AsNoTracking().SingleOrDefaultAsync(u => u.Id == id);
}
