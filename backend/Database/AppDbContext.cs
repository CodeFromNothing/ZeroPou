using Microsoft.EntityFrameworkCore;
using ZeroPou.Models;

namespace ZeroPou.Database;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();

    public DbSet<CarePlan> CarePlans => Set<CarePlan>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasIndex(user => user.Email).IsUnique();
        var plan = modelBuilder.Entity<CarePlan>();
        plan.HasKey(p => p.UserId);
        plan.HasOne<User>().WithOne().HasForeignKey<CarePlan>(p => p.UserId);
        plan.Property(p => p.Version).IsConcurrencyToken();
    }

    public async Task InitializeAsync()
    {
        await Database.EnsureCreatedAsync();
        // EnsureCreated skips existing databases, including the original Users-only schema.
        await Database.ExecuteSqlRawAsync("""
            CREATE TABLE IF NOT EXISTS CarePlans (
                UserId TEXT PRIMARY KEY NOT NULL REFERENCES Users(Id) ON DELETE CASCADE,
                Product TEXT NOT NULL, Ingredient TEXT NOT NULL, Start TEXT NOT NULL,
                RepeatDay INTEGER NOT NULL, Completed TEXT NOT NULL, Version TEXT NOT NULL
            )
            """);
    }
}
