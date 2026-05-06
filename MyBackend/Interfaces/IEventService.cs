using MyBackend.Models;

public interface IEventService
{
    Task<List<Event>?> GetAllEvents();
    Task<List<Event>?> GetUserEvents(int userId);
    Task<bool> AddEvent(EventRequest newEvent);
    Task<bool> DeleteEvent(int eventId);
    Task<bool> EditEvent(EventRequest editEvent);
    Task<List<User>?> GetAllAttendies(int eventId);
    Task<bool> UnAttendEvent(AttendanceRequest request);
    Task<bool> AttendEvent(AttendanceRequest request);
}