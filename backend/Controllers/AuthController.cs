using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;
using backend.DTOs;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        // EMAIL REGISTER

        [HttpPost("register")]
        public async Task<IActionResult> Register(
            [FromForm] RegisterDto dto)
        {
            var existingUser = _context.Users
                .FirstOrDefault(
                    u => u.Email == dto.Email
                );

            if (existingUser != null)
            {
                return BadRequest(
                    "Email already exists"
                );
            }

            string? imageUrl = null;

            if (dto.ProfileImage != null)
            {
                var uploadsFolder =
                    Path.Combine(
                        Directory.GetCurrentDirectory(),
                        "wwwroot/uploads"
                    );

                if (!Directory.Exists(uploadsFolder))
                {
                    Directory.CreateDirectory(
                        uploadsFolder
                    );
                }

                var fileName =
                    Guid.NewGuid().ToString() +
                    Path.GetExtension(
                        dto.ProfileImage.FileName
                    );

                var filePath =
                    Path.Combine(
                        uploadsFolder,
                        fileName
                    );

                using (
                    var stream =
                        new FileStream(
                            filePath,
                            FileMode.Create
                        )
                )
                {
                    await dto.ProfileImage.CopyToAsync(
                        stream
                    );
                }

                imageUrl =
                    $"{Request.Scheme}://" +
                    $"{Request.Host}/uploads/{fileName}";
            }

            var user = new User
            {
                Name = dto.Name,

                Email = dto.Email,

                PasswordHash =
                    BCrypt.Net.BCrypt.HashPassword(
                        dto.Password
                    ),

                ProfileImageUrl = imageUrl,

                AuthProvider = "Email"
            };

            _context.Users.Add(user);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message =
                    "User registered successfully"
            });
        }

        // EMAIL LOGIN

        [HttpPost("login")]
        public IActionResult Login(LoginDto dto)
        {
            var user = _context.Users
                .FirstOrDefault(
                    u => u.Email == dto.Email
                );

            if (user == null)
            {
                return BadRequest(
                    "User not found"
                );
            }

            bool isPasswordValid =
                BCrypt.Net.BCrypt.Verify(
                    dto.Password,
                    user.PasswordHash
                );

            if (!isPasswordValid)
            {
                return BadRequest(
                    "Invalid password"
                );
            }

            return Ok(new
            {
                message = "Login successful",

                user = new
                {
                    user.Id,
                    user.Name,
                    user.Email,
                    user.ProfileImageUrl,
                    user.IsPremium,
                    user.AuthProvider
                }
            });
        }

        // GOOGLE REGISTER

        [HttpPost("google-register")]
        public IActionResult GoogleRegister(
            [FromBody] GoogleRegisterDto dto)
        {
            var existingUser =
                _context.Users.FirstOrDefault(
                    u => u.Email == dto.Email
                );

            if (existingUser != null)
            {
                return Ok(new
                {
                    message =
                        "Google user already exists",

                    user = existingUser
                });
            }

            var user = new User
            {
                Name = dto.Name,

                Email = dto.Email,

                PasswordHash = "",

                ProfileImageUrl =
                    dto.ProfileImageUrl,

                AuthProvider = "Google"
            };

            _context.Users.Add(user);

            _context.SaveChanges();

            return Ok(new
            {
                message =
                    "Google user registered",

                user
            });
        }
    }
}