namespace backend.Models
{
    public class User
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string PasswordHash { get; set; } = string.Empty;

        public string? ProfileImageUrl { get; set; }

        public bool IsPremium { get; set; } = false;

        public string AuthProvider { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } =
            DateTime.Now;
    }
}