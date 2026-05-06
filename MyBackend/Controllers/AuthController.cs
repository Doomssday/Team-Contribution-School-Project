using Microsoft.AspNetCore.Mvc;
using MyBackend.Models;

[ApiController]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequestDto userDto)
    {
        var result = await _authService.LoginAsync(userDto.Email, userDto.Password);

        if (!result.Success)
        {
            return Unauthorized(new { success = false, message = result.Message });
        }

        return Ok(new
        {
            success = true,
            message = result.Message,
            token = result.Token,
            user = result.User
        });
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto dto)
    {
        var result = await _authService.RegisterAsync(dto);

        if (!result.Success)
        {
            return BadRequest(new { success = false, message = result.Message });
        }

        return Ok(new
        {
            success = true,
            message = result.Message
        });
    }

    [HttpGet("logout")]
    public IActionResult Logout()
    {
        // Mirror frontend logout semantics: clear token/user on client
        return Ok(new
        {
            success = true,
            message = "Logged out.",
            token = (string?)null,
            user = (User?)null
        });
    }
}

