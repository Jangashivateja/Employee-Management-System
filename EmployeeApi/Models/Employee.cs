using System.ComponentModel.DataAnnotations;
namespace EmployeeApi.Models;

public class Employee
{
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = "";

    [Required]
    [EmailAddress]
    [MaxLength(150)]
    public string Email { get; set; } = "";

    [Required]
    [MaxLength(100)]
    public string Department { get; set;} = "";

    [Required]
    [MaxLength(100)]
    public string Designation { get; set; } = "";

    [Range(0.01,100000000)]
    public decimal Salary { get; set; }
    public DateOnly JoinDate { get; set; }
}