using Book_Store.Models;
using Microsoft.AspNetCore.Mvc;

namespace Book_Store.Controllers
{
    public class TestController : Controller
    {

        private readonly LibraryDbContext _context;

        public TestController(LibraryDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            var books = _context.Books.ToList();
            return Ok(books);
        }
    }

}

