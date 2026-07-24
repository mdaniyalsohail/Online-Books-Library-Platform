using Microsoft.AspNetCore.Mvc;
using System.Linq;
using Book_Store.Models;    // your models namespace
using System.Threading.Tasks;

namespace Book_Store.Controllers
{
    [Route("Auth")]
    public class AuthController : Controller
    {
        private readonly LibraryDbContext _context;

        public AuthController(LibraryDbContext context)
        {
            _context = context;
        }

        // DTOs (simple inline)
        public class RegisterDto
        {
            public string Username { get; set; }
            public string Email { get; set; }
            public string Password { get; set; }
        }

        public class LoginDto
        {
            public string Email { get; set; }
            public string Password { get; set; }
        }

        public class VerifyDto
        {
            public string Enrollment { get; set; }
            public int UserId { get; set; }
        }

        // REGISTER
        [HttpPost("Register")]
        public IActionResult Register([FromBody] RegisterDto dto)
        {
            if (dto == null || string.IsNullOrWhiteSpace(dto.Email) || string.IsNullOrWhiteSpace(dto.Password))
                return BadRequest(new { success = false, message = "Invalid input" });

            // check exists
            var exists = _context.Users.Any(u => u.Email == dto.Email);
            if (exists)
                return Conflict(new { success = false, message = "Email already registered" });

            var user = new User
            {
                Email = dto.Email,
                Password = dto.Password,   // NOTE: plain text for project simplicity
                Username = dto.Username,
                Role = "User",
                EnrollmentNumber = null,
                IsBahriaStudent = false
            };

            _context.Users.Add(user);
            _context.SaveChanges();

            return Ok(new { success = true, userid = user.UserID, username = user.Username, isBahriaStudent = user.IsBahriaStudent, enrollment = user.EnrollmentNumber, role = user.Role });
        }

        // LOGIN
        [HttpPost("Login")]
        public IActionResult Login([FromBody] LoginDto dto)
        {
            if (dto == null) return BadRequest(new { success = false });

            var user = _context.Users.FirstOrDefault(u => u.Email == dto.Email && u.Password == dto.Password);
            if (user == null)
                return Unauthorized(new { success = false, message = "Invalid credentials" });

            return Ok(new
            {
                success = true,
                userid = user.UserID,
                username = user.Username,
                isBahriaStudent = user.IsBahriaStudent,
                enrollment = user.EnrollmentNumber,
                role = user.Role,
                email = user.Email
            });
        }

        // VERIFY BAHRIA STUDENT
        [HttpPost("VerifyStudent")]
        public IActionResult VerifyStudent([FromBody] VerifyDto dto)
        {
            if (dto == null || string.IsNullOrWhiteSpace(dto.Enrollment))
                return BadRequest(new { success = false, valid = false, message = "Invalid input" });

            bool exists = _context.BahriaStudentList.Any(b => b.EnrollmentNumber == dto.Enrollment);

            if (!exists)
                return Ok(new { success = true, valid = false });

            // update user record
            var user = _context.Users.FirstOrDefault(u => u.UserID == dto.UserId);
            if (user != null)
            {
                user.IsBahriaStudent = true;
                user.EnrollmentNumber = dto.Enrollment;
                _context.SaveChanges();
                return Ok(new { success = true, valid = true });
            }

            return NotFound(new { success = false, valid = false });
        }
    }
}
