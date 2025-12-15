// ==========================================
// IMPORTS
// ==========================================
// Import necessary React hooks and Axios for API calls
import { useState, useEffect } from 'react'
import Axios from 'axios'

// ==========================================
// MAIN APP COMPONENT
// ==========================================
/**
 * Gallery App - An elegant image gallery fetching photos from Lorem Picsum API
 * 
 * Features:
 * - Fetches 30 images per page from Lorem Picsum API
 * - Displays images in a beautiful responsive grid
 * - Pagination to navigate through different pages
 * - Hover effects and smooth animations
 * - Loading state handling
 * 
 * Built with React 19, Axios, Vite, and Tailwind CSS
 */
function App() {
  
  // ==========================================
  // STATE MANAGEMENT
  // ==========================================
  
  // State to store the array of fetched images
  // Each image object contains: id, author, download_url, url, etc.
  const [userdata, setUserdata] = useState([])
  
  // State to track current page number (starts from 1)
  // Used for pagination - each page loads 30 new images
  const [page, setPage] = useState(1)
  
  // State to track loading status while fetching data
  // Shows a loading spinner when true
  const [loading, setLoading] = useState(false)

  // ==========================================
  // API CALL FUNCTION
  // ==========================================
  
  /**
   * getData - Fetches images from Lorem Picsum API
   * 
   * How it works:
   * 1. Sets loading state to true (shows loading spinner)
   * 2. Makes GET request to API with page number and limit
   * 3. Updates userdata state with fetched images
   * 4. Sets loading state to false (hides loading spinner)
   * 5. Handles errors gracefully with console log
   */
  const getData = async () => {
    try {
      // Show loading spinner
      setLoading(true)
      
      // Make API call with current page number
      // Fetches 30 images per page
      const response = await Axios.get(
        `https://picsum.photos/v2/list?page=${page}&limit=30`
      )
      
      // Log for debugging (can see in browser console)
      console.log("✅ Images fetched successfully:", response.data)
      
      // Update state with fetched images
      setUserdata(response.data)
    } catch (error) {
      // Handle errors (network issues, API down, etc.)
      console.error("❌ Error fetching images:", error)
    } finally {
      // Hide loading spinner (runs whether success or error)
      setLoading(false)
    }
  }

  // ==========================================
  // SIDE EFFECTS
  // ==========================================
  
  /**
   * useEffect - Fetch data whenever page number changes
   * 
   * Dependencies: [page]
   * - Runs on component mount (page = 1)
   * - Runs whenever page number changes
   * - This automatically loads new images when user clicks pagination
   */
  useEffect(() => {
    getData()
    // Scroll to top when page changes for better UX
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page]) // Dependency array - runs when 'page' changes

  // ==========================================
  // RENDER CONTENT BASED ON STATE
  // ==========================================
  
  /**
   * Conditional rendering logic:
   * 1. If loading: show loading spinner
   * 2. If no data: show "no images" message
   * 3. If data exists: render image grid
   */
  let contentToRender;
  
  if (loading) {
    // LOADING STATE - Show spinner while fetching
    contentToRender = (
      <div className='flex flex-col items-center justify-center h-96'>
        {/* Animated loading spinner */}
        <div className='w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4'></div>
        <h2 className='text-white text-2xl font-semibold'>Loading amazing photos...</h2>
      </div>
    )
  } else if (userdata.length === 0) {
    // EMPTY STATE - No images found
    contentToRender = (
      <div className='flex flex-col items-center justify-center h-96'>
        <div className='text-6xl mb-4'>📷</div>
        <h2 className='text-white text-2xl'>No images found!</h2>
        <p className='text-gray-400 mt-2'>Try refreshing the page</p>
      </div>
    )
  } else {
    // SUCCESS STATE - Display images in grid
    // Map through userdata array to create image cards
    contentToRender = userdata.map((item, index) => (
      // Individual image card with hover effects
      <div 
        key={item.id} // Use unique id instead of index for better performance
        className='group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105'
      >
        {/* Clickable link to original image */}
        <a 
          href={item.url} 
          target="_blank" 
          rel="noreferrer"
          className='block'
        >
          {/* Image with object-cover to maintain aspect ratio */}
          <img 
            src={item.download_url} 
            alt={`Photo by ${item.author}`}
            className='w-full h-80 object-cover'
            loading="lazy" // Lazy loading for better performance
          />
          
          {/* Overlay that appears on hover */}
          <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end'>
            <div className='p-4 w-full'>
              {/* Photographer name */}
              <h3 className='text-white text-xl font-bold mb-1'>
                📸 {item.author}
              </h3>
              {/* Image dimensions */}
              <p className='text-gray-300 text-sm'>
                {item.width} × {item.height}
              </p>
            </div>
          </div>
        </a>
      </div>
    ))
  }

  // ==========================================
  // JSX RENDER - THE UI
  // ==========================================
  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black'>
      
      {/* ==========================================
          HEADER SECTION - Title and Page Number
          ========================================== */}
      <header className='bg-gradient-to-r from-amber-500 to-orange-600 shadow-2xl'>
        <div className='container mx-auto px-6 py-8'>
          <div className='flex flex-col sm:flex-row justify-between items-center gap-4'>
            {/* App title */}
            <div className='text-center sm:text-left'>
              <h1 className='text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-2'>
                📷 Photo Gallery
              </h1>
              <p className='text-white/90 text-lg'>
                Discover beautiful photos from talented photographers
              </p>
            </div>
            
            {/* Current page badge */}
            <div className='flex items-center gap-3 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-white/30'>
              <span className='text-white font-semibold'>Page</span>
              <div className='bg-white text-amber-600 font-bold text-xl px-4 py-2 rounded-full min-w-[3rem] text-center'>
                {page}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ==========================================
          MAIN CONTENT - Image Gallery Grid
          ========================================== */}
      <main className='container mx-auto px-6 py-12'>
        {/* Stats bar showing total images loaded */}
        <div className='mb-8 text-center'>
          <p className='text-gray-400 text-lg'>
            {!loading && userdata.length > 0 && (
              <>
                Showing <span className='text-amber-500 font-bold'>{userdata.length}</span> photos
                {' '}• Page <span className='text-amber-500 font-bold'>{page}</span>
              </>
            )}
          </p>
        </div>

        {/* Responsive grid layout for images */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {contentToRender}
        </div>
      </main>

      {/* ==========================================
          PAGINATION SECTION - Navigation Buttons
          ========================================== */}
      <footer className='bg-gray-900/50 backdrop-blur-sm border-t border-gray-700 sticky bottom-0'>
        <div className='container mx-auto px-6 py-6'>
          <div className='flex flex-col sm:flex-row justify-center items-center gap-4'>
            
            {/* Previous button */}
            <button
              className={`
                px-8 py-3 rounded-full font-bold text-lg shadow-lg
                transform transition-all duration-200
                ${page > 1 
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-600 hover:to-orange-700 hover:scale-105 active:scale-95' 
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                }
              `}
              onClick={() => {
                if (page > 1) {
                  setPage(page - 1)
                }
              }}
              disabled={page === 1 || loading} // Disable if on first page or loading
            >
              ← Previous
            </button>

            {/* Page indicator */}
            <div className='bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 rounded-full'>
              <span className='text-white font-bold text-lg'>
                Page {page}
              </span>
            </div>

            {/* Next button */}
            <button
              className={`
                px-8 py-3 rounded-full font-bold text-lg shadow-lg
                bg-gradient-to-r from-amber-500 to-orange-600 text-white
                hover:from-amber-600 hover:to-orange-700
                transform hover:scale-105 active:scale-95
                transition-all duration-200
                ${loading ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              onClick={() => {
                setPage(page + 1)
              }}
              disabled={loading} // Disable while loading
            >
              Next →
            </button>
          </div>

          {/* Attribution */}
          <div className='text-center mt-6'>
            <p className='text-gray-400 text-sm mb-1'>
              Images from{' '}
              <a 
                href="https://picsum.photos" 
                target="_blank" 
                rel="noreferrer"
                className='text-amber-500 hover:text-amber-400 underline'
              >
                Lorem Picsum
              </a>
            </p>
            <p className='text-gray-500 text-sm'>
              Made with <span className='text-red-500 animate-pulse'>❤️</span> by{' '}
              <span className='font-bold text-white'>Mayank Soni</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Export the App component
export default App
