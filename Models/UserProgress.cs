using System.ComponentModel.DataAnnotations;

namespace Book_Store.Models
{
    public class UserProgress
    {
        [Key]
        public int ProgressID { get; set; }
        public int UserID { get; set; }
        public int BookID { get; set; }
        public int LastPage { get; set; }
    }
}
