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
    public class BahriaStudentListsController : Controller
    {
        private readonly LibraryDbContext _context;

        public BahriaStudentListsController(LibraryDbContext context)
        {
            _context = context;
        }

        // GET: BahriaStudentLists
        public async Task<IActionResult> Index()
        {
            return View(await _context.BahriaStudentList.ToListAsync());
        }

        // GET: BahriaStudentLists/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var bahriaStudentList = await _context.BahriaStudentList
                .FirstOrDefaultAsync(m => m.ID == id);
            if (bahriaStudentList == null)
            {
                return NotFound();
            }

            return View(bahriaStudentList);
        }

        // GET: BahriaStudentLists/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: BahriaStudentLists/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("ID,EnrollmentNumber,Name")] BahriaStudentList bahriaStudentList)
        {
            if (ModelState.IsValid)
            {
                _context.Add(bahriaStudentList);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            return View(bahriaStudentList);
        }

        // GET: BahriaStudentLists/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var bahriaStudentList = await _context.BahriaStudentList.FindAsync(id);
            if (bahriaStudentList == null)
            {
                return NotFound();
            }
            return View(bahriaStudentList);
        }

        // POST: BahriaStudentLists/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, [Bind("ID,EnrollmentNumber,Name")] BahriaStudentList bahriaStudentList)
        {
            if (id != bahriaStudentList.ID)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    _context.Update(bahriaStudentList);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!BahriaStudentListExists(bahriaStudentList.ID))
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
            return View(bahriaStudentList);
        }

        // GET: BahriaStudentLists/Delete/5
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var bahriaStudentList = await _context.BahriaStudentList
                .FirstOrDefaultAsync(m => m.ID == id);
            if (bahriaStudentList == null)
            {
                return NotFound();
            }

            return View(bahriaStudentList);
        }

        // POST: BahriaStudentLists/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var bahriaStudentList = await _context.BahriaStudentList.FindAsync(id);
            if (bahriaStudentList != null)
            {
                _context.BahriaStudentList.Remove(bahriaStudentList);
            }

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        private bool BahriaStudentListExists(int id)
        {
            return _context.BahriaStudentList.Any(e => e.ID == id);
        }
    }
}
