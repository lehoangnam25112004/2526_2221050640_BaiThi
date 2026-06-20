using Microsoft.EntityFrameworkCore;
using 2526_2221050640_BaiThi.Data;

var builder = WebApplication.CreateBuilder(args);
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    // Tự động nhận diện Sqlite hoặc SQL Server dựa trên chuỗi kết nối
    if (connectionString != null && connectionString.Contains(".db"))
    {
        options.UseSqlite(connectionString);
    }
    else
    {
        options.UseSqlServer(connectionString);
    }
});

// Add services to the container.
builder.Services.AddControllersWithViews();

var app = builder.Build();

// Tự động nạp dữ liệu Seed từ DbInitializer
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<ApplicationDbContext>();
    DbInitializer.Initialize(context);
}

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseRouting();

app.UseAuthorization();

app.MapStaticAssets();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=PhongBan}/{action=Index}/{id?}")
    .WithStaticAssets();

app.Run();