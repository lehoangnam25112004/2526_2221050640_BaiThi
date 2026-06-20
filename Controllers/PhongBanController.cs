using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using _2526_2221050640_BaiThi.Data;
using _2526_2221050640_BaiThi.Models;
using _2526_2221050640_BaiThi.ViewModels;

namespace _2526_2221050640_BaiThi.Controllers
{
    public class PhongBanController(ApplicationDbContext context) : Controller
    {
        private readonly ApplicationDbContext _context = context;

        public IActionResult Index()
        {
            return View();
        }

        public async Task<IActionResult> GetPhongBans(int page = 1, int pageSize = 10)
        {
            var query = _context.PhongBans
                .AsNoTracking()
                .OrderByDescending(x => x.Id);

            var totalItems = await query.CountAsync();

            var items = await query
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var result = new PagedResult<PhongBan>
            {
                Items = items,
                CurrentPage = page,
                PageSize = pageSize,
                TotalItems = totalItems
            };

            return PartialView("PhongBanTable", result);
        }

        [HttpGet]
        public IActionResult Create()
        {
            return PartialView("Create");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(PhongBan model)
        {
            if (!ModelState.IsValid)
            {
                return PartialView("Create", model);
            }

            _context.PhongBans.Add(model);

            await _context.SaveChangesAsync();

            return Json(new
            {
                success = true
            });
        }

        [HttpGet]
        public async Task<IActionResult> Edit(int id)
        {
            var item = await _context.PhongBans.FindAsync(id);

            if (item == null)
            {
                return NotFound();
            }

            return PartialView("Edit", item);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(PhongBan model)
        {
            if (!ModelState.IsValid)
            {
                return PartialView("Edit", model);
            }

            var existingItem = await _context.PhongBans.FindAsync(model.Id);

            if (existingItem == null)
            {
                return NotFound();
            }

            existingItem.TenPhongBan = model.TenPhongBan;
            existingItem.MaPhongBan = model.MaPhongBan;

            await _context.SaveChangesAsync();

            return Json(new
            {
                success = true
            });
        }

        [HttpGet]
        public async Task<IActionResult> Delete(int id)
        {
            var item = await _context.PhongBans
                .AsNoTracking()
                .FirstOrDefaultAsync(x => x.Id == id);

            if (item == null)
            {
                return NotFound();
            }

            return PartialView("Delete", item);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Delete(PhongBan model)
        {
            var existingItem = await _context.PhongBans
                .FindAsync(model.Id);

            if (existingItem == null)
            {
                return Json(new
                {
                    success = false
                });
            }

            _context.PhongBans.Remove(existingItem);

            await _context.SaveChangesAsync();

            return Json(new
            {
                success = true
            });
        }
    }
}