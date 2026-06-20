using Microsoft.EntityFrameworkCore;
using _2526_2221050640_BaiThi.Models;

namespace _2526_2221050640_BaiThi.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<PhongBan> PhongBans { get; set; }
    }
}