using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using Book_Store.Models;

namespace Book_Store.Controllers
{
    public class UserProgressesController : Controller
    {
        private readonly LibraryDbContext _context;

        public UserProgressesController(LibraryDbContext context)
        {
            _context = context;
        }

        // GET: UserProgresses
        public async Task<IActionResult> Index()
        {
            return View(await _context.UserProgress.ToListAsync());
        }

        // GET: UserProgresses/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var userProgress = await _context.UserProgress
                .FirstOrDefaultAsync(m => m.ProgressID == id);
            if (userProgress == null)
            {
                return NotFound();
            }

            return View(userProgress);
        }

        // GET: UserProgresses/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: UserProgresses/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("ProgressID,UserID,BookID,LastPage")] UserProgress userProgress)
        {
            if (ModelState.IsValid)
            {
                _context.Add(userProgress);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            return View(userProgress);
        }

        // GET: UserProgresses/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var userProgress = await _context.UserProgress.FindAsync(id);
            if (userProgress == null)
            {
                return NotFound();
            }
            return View(userProgress);
        }

        // POST: UserProgresses/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, [Bind("ProgressID,UserID,BookID,LastPage")] UserProgress userProgress)
        {
            if (id != userProgress.ProgressID)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    _context.Update(userProgress);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!UserProgressExists(userProgress.ProgressID))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            return View(userProgress);
        }

        // GET: UserProgresses/Delete/5
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var userProgress = await _context.UserProgress
                .FirstOrDefaultAsync(m => m.ProgressID == id);
            if (userProgress == null)
            {
                return NotFound();
            }

            return View(userProgress);
        }

        // POST: UserProgresses/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var userProgress = await _context.UserProgress.FindAsync(id);
            if (userProgress != null)
            {
                _context.UserProgress.Remove(userProgress);
            }

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        private bool UserProgressExists(int id)
        {
            return _context.UserProgress.Any(e => e.ProgressID == id);
        }
    }
}
