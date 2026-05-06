using System.Threading.Tasks;
using Microsoft.Data.Sqlite;
using MyBackend.interfaces;
using MyBackend.Models;

public class EventQueries
{
    private readonly IDatabaseService _connection;
    public EventQueries(IDatabaseService connection)
    {
        _connection = connection;
    }

    public async Task<List<Event>> GetAllEvents()
    {
        DateTime today = DateTime.Now;
        string query = $"SELECT * FROM Event WHERE dateTime >= @Today";
        return await _connection.QueryListAsync<Event>(query, new { Today = today });
    }

    public async Task<List<Event>> GetUserEvents(int userId)
    {
        DateTime today = DateTime.Now;
        string query = $"SELECT eventId FROM eventAttendee WHERE userId = @UserId";
        List<int> events = await _connection.QueryListAsync<int>(query, new { UserId = userId });

        List<Event> results = new();
        foreach (int i in events)
        {
            string query1 = $"SELECT * FROM Event WHERE dateTime >= @Today AND id = @Id";
            Event e = await _connection.QuerySingleAsync<Event>(query1, new { Today = today, Id = i });
            if (e != null && !results.Any(x => x.Id == e.Id))
                results.Add(e);
        }
        return results;
    }

    public async Task<bool> UnattendEvent(int eventId, int userId)
    {
        try
        {
            string query = $"DELETE FROM eventAttendee WHERE eventId = @EventId AND userId = @UserId;";
            await _connection.ExecuteAsync(query, new { UserId = userId, EventId = eventId });
            return true;
        }
        catch(Exception ex)
        {
            Console.WriteLine(ex.Message);
            return false;
        }
        
    }

    public async Task<bool> AttendEvent(int eventId, int userId)
    {
        try
        {
            string query = $"INSERT INTO eventAttendee (eventId, userId, status)VALUES (@EventId, @UserId, @Status);";
            await _connection.ExecuteAsync(query, new { UserId = userId, EventId = eventId, Status = true });
            return true;
        }
        catch(Exception ex)
        {
            Console.WriteLine(ex.Message);
            return false;
        }
    }
    
    public async Task<List<User>> GetAttendies(int eventId)
    {
        string query = $"SELECT userId FROM eventAttendee WHERE eventId = @EventId";
        List<int> users = await _connection.QueryListAsync<int>(query, new { EventId = eventId });

        List<User> results = new();
        foreach (int i in users)
        {
            string query1 = $"SELECT * FROM user WHERE id = @Id";
            User e = await _connection.QuerySingleAsync<User>(query1, new { Id = i });
            if (e != null && !results.Any(x => x.Id == e.Id))
                results.Add(e);
        }
        return results;
    }

    public async Task<bool> DeleteEvent(int eventId)
    {
        try
        {
            //remove attendies
            string query1 = "DELETE FROM eventAttendee WHERE eventId = @EventId";
            await _connection.ExecuteAsync(query1, new { EventId = eventId });

            string query2 = "DELETE FROM Event WHERE id = @EventId";
            await _connection.ExecuteAsync(query2, new { EventId = eventId });
            return true;
        } catch(Exception ex)
        {
            Console.WriteLine(ex.Message);
            return false;
        }
    }

    public async Task<bool> AddEvent(EventRequest newEvent)
    {
        string query = @"INSERT INTO Event (roomId, title, description, dateTime)
                           VALUES (@RoomId, @Title, @Description, @DateTime);";
        try
        {
            await _connection.ExecuteAsync(query, newEvent);
            return true;
        }
        catch(SqliteException ex)
        {
            Console.WriteLine(ex.Message);
            return false;
        }
        
    }

    public async Task<bool> EditEvent(EventRequest editEvent)
    {
        try
        {
            string query = @"UPDATE Event SET roomId = @RoomId, title = @Title, description = @Description, dateTime = @DateTime
                           WHERE id = @Id;";
            await _connection.ExecuteAsync(query, editEvent);
            return true;
        }
        catch(Exception ex)
        {
            Console.WriteLine(ex.Message);
            return false;
        }
        
    }
}