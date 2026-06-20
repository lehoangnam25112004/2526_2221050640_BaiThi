using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace _2526_2221050640_BaiThi.Models
{
    public class PhongBan
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Tên phòng ban không được để trống")]
        [StringLength(100)]
        public string TenPhongBan { get; set; } = string.Empty;

        [Required(ErrorMessage = "Tên phòng ban không được để trống")]
        [StringLength(100)]
        public string MaPhongBan { get; set; } = string.Empty;

    }
}