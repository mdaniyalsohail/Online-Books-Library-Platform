using System.ComponentModel.DataAnnotations;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using Book_Store.Models;

namespace Book_Store.Models
{
    public class LibraryDbContext : DbContext
    {
        public LibraryDbContext(DbContextOptions<LibraryDbContext> options) : base(options) { }
        

        public DbSet<Book> Books { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<BahriaStudentList> BahriaStudentList { get; set; }
        public DbSet<Wishlist> Wishlist { get; set; }
        public DbSet<UserProgress> UserProgress { get; set; }
    }
}
