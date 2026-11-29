namespace EmployeeApi.Data;
using Microsoft.EntityFrameworkCore;
using EmployeeApi.Models;

public class AppDbContext : DbContext
{
   public AppDbContext(DbContextOptions<AppDbContext> options) : base(options){ }

   public DbSet<Employee> Employees{ get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.Entity<Employee>()
            .HasIndex(e=> e.Email)
            .IsUnique();
        modelBuilder.Entity<Employee>()
            .Property(e=>e.Salary)
            .HasPrecision(10,2);
    }
}