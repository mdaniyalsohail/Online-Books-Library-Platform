// Books Data Array - Contains all book information
const books = [
    {
        id: 1,
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        category: "Computer Science",
        image: "https://i.pinimg.com/736x/5a/20/5a/5a205a1b8d33e5ad412defbd4338a822.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1ne1Kp0WJwngK88PDSHNKcQ9vOr-GX8nY",
        readLink: "https://drive.google.com/file/d/1ne1Kp0WJwngK88PDSHNKcQ9vOr-GX8nY/preview",
        exclusive: false,
        downloads: 1
        
    },
    {
        id: 2,
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Programming",
        image: "https://i.pinimg.com/1200x/81/21/dc/8121dc48ec937ecf919bc2c54aa961a4.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=142aAAIex-rLKlRfGm8-Xl6wkyX5OYlQ2",
        readLink: "https://drive.google.com/file/d/142aAAIex-rLKlRfGm8-Xl6wkyX5OYlQ2/preview",
        exclusive: false,
        downloads: 0
        
    },
    {
        id: 3,
        title: "Advanced Database Systems",
        author: "Dr. Ahmed Khan",
        category: "Computer Science",
        image: "https://i.pinimg.com/736x/c0/71/35/c071356bc29d10230095a064f48e35f1.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1CaxMhVRVYSIj37AJme63By-NsClbmlRw",
        readLink: "https://drive.google.com/file/d/1CaxMhVRVYSIj37AJme63By-NsClbmlRw/preview",
        exclusive: true,
        downloads: 0
        
    },
    {
        id: 4,
        title: "Artificial Intelligence: A Modern Approach",
        author: "Stuart Russell",
        category: "AI & ML",
        image: "https://i.pinimg.com/736x/23/9b/ff/239bff6a4a9e7265e2a6d77c7c9a718c.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1jIuMTkMhwYwUn0ouwwzpr6QRP9shCUDC",
        readLink: "https://drive.google.com/file/d/1jIuMTkMhwYwUn0ouwwzpr6QRP9shCUDC/preview",
        exclusive: false,
        downloads: 0
        
    },
    {
        id: 5,
        title: "Network Security Fundamentals",
        author: "William Stallings",
        category: "Cybersecurity",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTSgl6eXv6FrYG-rsVtvtrlNzxeRUA8P9rOA&s",
        downloadLink: "https://drive.google.com/uc?export=download&id=15m4s0A0jhiI5xBT-u4rBZ5Z-rPMfKNci",
        readLink: "https://drive.google.com/file/d/15m4s0A0jhiI5xBT-u4rBZ5Z-rPMfKNci/preview",
        exclusive: true,
        downloads: 0
        
    },
    {
        id: 6,
        title: "Design Patterns",
        author: "Gang of Four",
        category: "Programming",
        image: "https://i.pinimg.com/736x/78/a7/84/78a784e330d83e7aa87d9f869f165cfc.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1wvGNajEJM4Gf81bIc_Bv_aGXTslcMl7T",
        readLink: "https://drive.google.com/file/d/1wvGNajEJM4Gf81bIc_Bv_aGXTslcMl7T/preview",
        exclusive: false,
        downloads: 1
        
    },
    {
        id: 7,
        title: "Machine Learning Yearning",
        author: "Andrew Ng",
        category: "AI & ML",
        image: "https://i.pinimg.com/1200x/bd/ed/62/bded62d4c426aae898e7c4d70e74afe3.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1mv1Xeaes-DwAr3-OzmwL0xeEq6Vjef18",
        readLink: "https://drive.google.com/file/d/1mv1Xeaes-DwAr3-OzmwL0xeEq6Vjef18/preview",
        exclusive: false,
        downloads: 0
        
    },
    {
        id: 8,
        title: "Azure Architecture",
        author: "David Rendón & Brett Hargreaves",
        category: "Research",
        image: "https://i.pinimg.com/1200x/f4/6d/3b/f46d3b9f71f2c9a749537c82aaa5c449.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1S2h77Yj-Dl5-DCWNqsWdOzJZ0NVjfiyz",
        readLink: "https://drive.google.com/file/d/1S2h77Yj-Dl5-DCWNqsWdOzJZ0NVjfiyz/preview",
        exclusive: true,
        downloads: 2
        
    },
    {
        id: 9,
        title: "Data Structures and Algorithms in Python",
        author: "Michael T. Goodrich",
        category: "Programming",
        image: "https://i.pinimg.com/1200x/87/df/14/87df148c9a1e542b5f9355a0af737cba.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1C_8CmAfTxrqftEX9E-AK5-7dZYjqeZui",
        readLink: "https://drive.google.com/file/d/1C_8CmAfTxrqftEX9E-AK5-7dZYjqeZui/preview",
        exclusive: false,
        downloads: 1
        
    },
    {
        id: 10,
        title: "The Cloud Data Lake",
        author: "Rukmani Gopalan",
        category: "Computer Science",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrUQIJLKV4IZMjzVxuD3d27yFY1S3_t9p4tQ&s",
        downloadLink: "https://drive.google.com/uc?export=download&id=1RkR_1oNlXMfFTYZkgrR8DdKFMEfHnoU-",
        readLink: "https://drive.google.com/file/d/1RkR_1oNlXMfFTYZkgrR8DdKFMEfHnoU-/preview",
        exclusive: false,
        downloads: 0
        
    },
    {
        id: 11,
        title: "Java Cryptography:",
        author: "David Hook & Jon Eaves",
        category: "Cybersecurity",
        image: "https://i.pinimg.com/736x/52/fd/8a/52fd8ab14eaec49ccbae5dc36383f69c.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1m_6FVa9Xp59BtcjouH4_PkS4QxV6nlFE",
        readLink: "https://drive.google.com/file/d/1m_6FVa9Xp59BtcjouH4_PkS4QxV6nlFE/preview",
        exclusive: true,
        downloads: 2
        
    },
    {
        id: 12,
        title: "Deep Learning with PyTorch",
        author: "Eli Stevens",
        category: "AI & ML",
        image: "https://i.pinimg.com/736x/7a/b7/d3/7ab7d33b37b17e1d659324a2adf6dd9d.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1ENoKKFWEhD-DEMqlS5oRgzMOdxd5aMQy",
        readLink: "https://drive.google.com/file/d/1ENoKKFWEhD-DEMqlS5oRgzMOdxd5aMQy/preview",
        exclusive: false,
        downloads: 0
        
    },
    {
        id: 13,
        title: "Business Analytics",
        author: "James Evans",
        category: "Business",
        image: "https://i.pinimg.com/736x/5a/20/5a/5a205a1b8d33e5ad412defbd4338a822.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=10BG0Z2ypCTSK1exWCvxOkXmVBql8aXvc",
        readLink: "https://drive.google.com/file/d/10BG0Z2ypCTSK1exWCvxOkXmVBql8aXvc/preview",
        exclusive: false,
        downloads: 0
        
    },
    {
        id: 14,
        title: "Linear Algebra and Its Applications",
        author: "David C.lay",
        category: "Mathematics",
        image: "https://i.pinimg.com/736x/8c/4a/d1/8c4ad1b60baf6ede5eff6427a509c68e.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1zhptU5sWtQ0CLFwYSabchQCDq3Ol_ohO",
        readLink: "https://drive.google.com/file/d/1zhptU5sWtQ0CLFwYSabchQCDq3Ol_ohO/preview",
        exclusive: true,
        downloads: 0
        
    },
    {
        id: 15,
        title: "Modern Web Development",
        author: "Kyle Simpson",
        category: "Programming",
        image: "https://i.pinimg.com/736x/d3/a2/41/d3a241cdacfb135ff0f0428ec2023455.jpg",
        downloadLink: "https://drive.google.com/uc?export=download&id=1AURSeDqwg7JZPbYAbJuSTCT3CAoiNgeG",
        readLink: "https://drive.google.com/file/d/1AURSeDqwg7JZPbYAbJuSTCT3CAoiNgeG/preview",
        exclusive: false,
        downloads: 0
        
    }
];

// Function to get book by ID
function getBookById(id) {
    return books.find(book => book.id === id);
}

// Function to filter books by category
function filterBooksByCategory(category) {
    if (category === 'all') {
        return books;
    }
    return books.filter(book => book.category === category);
}

// Function to search books
function searchBooks(searchTerm) {
    const term = searchTerm.toLowerCase();
    return books.filter(book => 
        book.title.toLowerCase().includes(term) || 
        book.author.toLowerCase().includes(term)
    );
}

// Function to get trending books
function getTrendingBooks(limit = 5) {
    return [...books]
        .sort((a, b) => b.downloads - a.downloads)
        .slice(0, limit);
}

// Function to get exclusive books
function getExclusiveBooks() {
    return books.filter(book => book.exclusive);
}

// Admin functions to add, edit, delete books
function addBook(bookData) {
    const newBook = {
        id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
        ...bookData
    };
    books.push(newBook);
    return newBook;
}

function editBook(id, bookData) {
    const index = books.findIndex(book => book.id === id);
    if (index !== -1) {
        books[index] = { ...books[index], ...bookData };
        return books[index];
    }
    return null;
}

function deleteBook(id) {
    const index = books.findIndex(book => book.id === id);
    if (index !== -1) {
        const deletedBook = books.splice(index, 1)[0];
        return deletedBook;
    }
    return null;
}


(function restoreDownloads() {
    const saved = JSON.parse(localStorage.getItem('bookDownloads') || '[]');
    saved.forEach(s => {
        const book = books.find(b => b.id === s.id);
        if (book) book.downloads = s.downloads;
    });
})();
