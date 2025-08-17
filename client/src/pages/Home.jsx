import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {/* Navbar
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
        <div className="text-xl font-semibold text-blue-700">DFDetect</div>
        <div className="flex gap-6 text-gray-700">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/samples" className="hover:underline">Samples</Link>
          <Link to="/details" className="hover:underline">Details</Link>
        </div>
      </nav> */}

      {/* Hero Section */}
      <div className="relative flex flex-col lg:flex-row items-center justify-center px-8 py-16 max-w-7xl mx-auto">
        
        {/* Left content */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">DeepSafe</h1>
          <p className="text-lg text-gray-600 mb-6">See Beyond the Illusion</p>
          <Link to="/demo" className="inline-block bg-gray-200 text-gray-700 px-6 py-3 rounded shadow hover:bg-gray-300">Get Started</Link>
        </div>

        {/* Right image */}
        <div className="flex-1 mt-8 lg:mt-0 lg:ml-12 relative">
          <img 
            src="/DeepfakeDetection_Facebook.gif" 
            alt="Sample results" 
            className="rounded-lg shadow-lg"
          />
          <p className="text-xs text-gray-500 text-right mt-2">Image credits: <a href="https://ai.facebook.com" target="_blank" rel="noreferrer" className="underline">Facebook AI</a></p>
        </div>

        {/* Optional decorative triangle */}
        {/* <div className="absolute right-0 top-0 w-0 h-0 border-t-[250px] border-t-transparent border-l-[250px] border-l-[#E3E7F2] lg:block hidden"></div> */}
      </div>

      {/* Optional prediction section */}
      <div className="px-8 py-16 text-center">
        <h2 className="text-3xl font-semibold text-blue-700 mb-4">About Us</h2>
        <p className="text-gray-600 max-w-xl mx-auto">The model, containing over 653,000 parameters, was relatively simple, relying solely on dropout as its form of regularization. A dropout rate of 0.5 was applied to the dense layers, helping to prevent overfitting by encouraging each neuron to learn independently; essentially, half of the neurons were randomly deactivated for each batch, effectively creating a unique network per iteration and averaging the outcomes. The initial convolutional layers used a kernel size of 5 with 64 filters, followed by max pooling, while the deeper layers utilized fewer filters and incorporated a dilation rate of 2.  Impressively, the model achieved training accuracy approaching 99.9% and validation accuracy near 99%, reflecting its exceptional performance.</p>
      </div>
    </div>
  )
}

export default Home
