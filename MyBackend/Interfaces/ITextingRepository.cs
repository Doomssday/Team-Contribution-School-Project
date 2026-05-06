using MyBackend.Models;
namespace MyBackend.interfaces;

public interface ITextingRepository
{
    Task<List<Tekst>> GetTexts(int currentUserId, int targetUserId);
    Task SendText(int currentUserId, int targetUserId, string message);
    Task<List<User>>MyTextThreads(int currentUserId);
}
