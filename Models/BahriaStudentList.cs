using System.ComponentModel.DataAnnotations;
namespace Book_Store.Models
{
    public class BahriaStudentList
    {
        [Key]
        public int ID { get; set; }
        public string EnrollmentNumber { get; set; }
        public string Name { get; set; }
    }
}
