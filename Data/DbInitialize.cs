using Bogus;
using _2526_2221050640_BaiThi.Models;

namespace _2526_2221050640_BaiThi.Data
{
    public static class DbInitializer
    {
        public static void Initialize(ApplicationDbContext context)
        {
            context.Database.EnsureCreated();

            if (context.PhongBans.Any())
                return;

            var faker = new Faker<PhongBan>()
                .RuleFor(x => x.TenPhongBan,
                    f => f.Company.CompanyName())

                .RuleFor(x => x.TenPhongBan,
                    f => f.Company.CompanyName());

            var items = faker.Generate(200);

            context.PhongBans.AddRange(items);
            context.SaveChanges();
        }
    }
}