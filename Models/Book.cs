using System.ComponentModel.DataAnnotations;
namespace Book_Store.Models
{
    public class Book
    {
        [Key]
        public int BookID { get; set; }
        public string? Title { get; set; }
        public string? Author { get; set; }
        public int? Year { get; set; }
        public string? Genre { get; set; }
        public string? FileLink { get; set; }
        public string? DownloadLink { get; set; }
        public string? BookType { get; set; }
    }
}
