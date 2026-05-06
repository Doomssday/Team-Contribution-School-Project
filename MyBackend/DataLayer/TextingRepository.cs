using MyBackend.interfaces;
using MyBackend.Models;

public class TextingRepository : ITextingRepository
{
    private readonly IDatabaseService _connection;

    public TextingRepository(IDatabaseService connection)
    {
        _connection = connection;
    }

    public async Task<List<Tekst>> GetTexts(int currentUserId, int targetUserId)
    {
        var sql = @"
            SELECT *
            FROM Tekst
            WHERE (SenderId = @currentUserId AND ReceiverId = @targetUserId)
            OR (SenderId = @targetUserId AND ReceiverId = @currentUserId)
            ORDER BY Timestamp
        ";

        return await _connection.QueryListAsync<Tekst>(sql, new 
        { 
            currentUserId, 
            targetUserId 
        });
    }

    public async Task SendText(int currentUserId, int targetUserId, string message)
    {
        var sql = @"
            INSERT INTO tekst (SenderId, ReceiverId, Text, Timestamp)
            VALUES (@currentUserId, @targetUserId, @message, @timestamp)
        ";

        await _connection.ExecuteAsync(sql, new
        {
            currentUserId,
            targetUserId,
            message,
            timestamp = DateTime.Now
        });
    }
    public async Task<List<User>> MyTextThreads(int currentUserId)
    {
        var sql = @"
                SELECT DISTINCT u.*
                FROM Tekst t
                JOIN User u ON u.Id = CASE 
                    WHEN t.SenderId = @currentUserId THEN t.ReceiverId
                    ELSE t.SenderId
                    END
                WHERE t.SenderId = @currentUserId OR t.ReceiverId = @currentUserId
            ";

        return await _connection.QueryListAsync<User>(sql, new { currentUserId});
    }
}
