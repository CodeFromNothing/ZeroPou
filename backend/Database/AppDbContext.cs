using Microsoft.EntityFrameworkCore;
using ZeroPou.Models;

namespace ZeroPou.Database;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder) =>
        modelBuilder.Entity<User>().HasIndex(user => user.Email).IsUnique();
}
