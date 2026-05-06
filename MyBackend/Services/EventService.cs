using MyBackend.Models;

public class EventService : IEventService
{
    private readonly EventQueries _eventData;

    public EventService(EventQueries eventData)
    {
        _eventData = eventData;
    }

    public async Task<List<Event>?> GetAllEvents()
    {
        List<Event> events = await _eventData.GetAllEvents();
        if(events.Count == 0)
            return null;
        return events;
    }

    public async Task<List<Event>?> GetUserEvents(int userId)
    {
        List<Event> events = await _eventData.GetUserEvents(userId);
        if(events.Count == 0)
            return null;
        return events;
    }

    public async Task<bool> AddEvent(EventRequest newEvent)
    {
        return await _eventData.AddEvent(newEvent);
    }

    public async Task<bool> DeleteEvent(int eventId)
    {
        return await _eventData.DeleteEvent(eventId);
    }

    public async Task<bool> EditEvent(EventRequest editEvent)
    {
        return await _eventData.EditEvent(editEvent);
    }

    public async Task<List<User>?> GetAllAttendies(int eventId)
    {
        List<User> users = await _eventData.GetAttendies(eventId);
        if(users.Count == 0)
            return null;
        return users;
    }

    public async Task<bool> AttendEvent(AttendanceRequest request)
    {
        return await _eventData.AttendEvent(request.EventId, request.UserId);
    }

    public async Task<bool> UnAttendEvent(AttendanceRequest request)
    {
        return await _eventData.UnattendEvent(request.EventId, request.UserId);
    }
}
