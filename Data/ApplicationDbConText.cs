using Microsoft.EntityFrameworkCore;
using BaiThi.Models;

namespace BaiThi.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<PhongBan> PhongBans { get; set; }
    }
}