using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using MyBackend.Models;

[ApiController]
[Route("events")]
public class EventController : ControllerBase
{
    private readonly IEventService _eventService;
    public EventController(IEventService eventService)
    {
        _eventService = eventService;
    }

    /// <summary>
    /// Retrieves all events.
    /// </summary>
    /// <returns>A list of all events.</returns>
    [HttpGet]
    public async Task<IActionResult> GetAllEvents()
    {
        List<Event>? events = await _eventService.GetAllEvents();
        if(events is null)
            return NotFound();

        return Ok(events);
    }

    /// <summary>
    /// Retrieves all events for a specific user.
    /// </summary>
    /// <param name="userId">The ID of the user.</param>
    /// <returns>A list of events the user is attending.</returns>
    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetEventsByUser(int userId)
    {
        List<Event>? events = await _eventService.GetUserEvents(userId);
        if(events is null)
            return NotFound();

        return Ok(events);
    }

    /// <summary>
    /// Adds a new event.
    /// </summary>
    /// <param name="newevent">The event to add.</param>
    /// <returns>An ActionResult indicating the result of the operation.</returns>
    [HttpPost]
    public async Task<IActionResult> AddEvent([FromBody] EventRequest newevent)
    {
        bool result = await _eventService.AddEvent(newevent);
        if(!result)
            return BadRequest();
        return Ok();
    }

    /// <summary>
    /// Deletes an event.
    /// </summary>
    /// <param name="eventId">The ID of the event to delete.</param>
    /// <returns>An ActionResult indicating the result of the operation.</returns>
    [HttpDelete("{eventId}")]
    public async Task<IActionResult> DeleteEvent(int eventId)
    {
        bool result = await _eventService.DeleteEvent(eventId);
        if(!result)
            return StatusCode(500);
        return Ok();
    }

    /// <summary>
    /// Edits an existing event.
    /// </summary>
    /// <param name="editevent">The event with updated information.</param>
    /// <returns>An ActionResult indicating the result of the operation.</returns>
    [HttpPut]
    public async Task<IActionResult> EditEvent([FromBody] EventRequest editevent)
    {
        bool result = await _eventService.EditEvent(editevent);
        if(!result)
            return BadRequest();
        return Ok();
    }

    /// <summary>
    /// Retrieves all attendees for a specific event.
    /// </summary>
    /// <param name="eventId">The ID of the event.</param>
    /// <returns>A list of users attending the event.</returns>
    [HttpGet("{eventId}/attendies")]
    public async Task<IActionResult> GetAttendies(int eventId)
    {
        List<User>? users = await _eventService.GetAllAttendies(eventId);
        if(users is null)
            return NotFound();

        return Ok(users);
    }

    /// <summary>
    /// Marks a user as attending an event.
    /// </summary>
    /// <param name="request">The attendance request.</param>
    /// <returns>An ActionResult indicating the result of the operation.</returns>
    [HttpPost("attend")]
    public async Task<IActionResult> AttendEvent([FromBody] AttendanceRequest request)
    {
        bool result = await _eventService.AttendEvent(request);
        if(!result)
            return StatusCode(500);
        return Ok();
    }

    /// <summary>
    /// Removes a user's attendance from an event.
    /// </summary>
    /// <param name="request">The attendance request to remove.</param>
    /// <returns>An ActionResult indicating the result of the operation.</returns>
    [HttpDelete("unattend")]
    public async Task<IActionResult> UnAttendEvent([FromBody] AttendanceRequest request)
    {
        bool result = await _eventService.UnAttendEvent(request);
        if(!result)
            return StatusCode(500);
        return Ok();
    }
}