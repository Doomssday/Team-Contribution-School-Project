using System.ComponentModel.DataAnnotations;

namespace MyBackend.Models
{
    /// <summary>
    /// Request model for login.
    /// </summary>
    public class LoginRequestDto
    {
        [Required]
        [EmailAddress]
        [StringLength(100, MinimumLength = 6, ErrorMessage = "E-mail must be 6-100 characters.")]
        [RegularExpression(@"^\S+$", ErrorMessage = "Email cannot be whitespace.")]
        public string Email { get; set; } = string.Empty;

        [Required]
        [StringLength(100, MinimumLength = 6, ErrorMessage = "Password must be 6-100 characters.")]
        [RegularExpression(@"^\S+$", ErrorMessage = "Password cannot be whitespace.")]
        [DataType(DataType.Password)]
        public string Password { get; set; } = string.Empty;
    }
}

