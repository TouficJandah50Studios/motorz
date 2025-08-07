import { NextPage } from 'next';
import Head from 'next/head';

const HomePage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Home | Motorz</title>
        <meta name="description" content="Welcome to Motorz - Your automotive marketplace" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to Motorz
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your premier automotive marketplace
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Browse Cars</h2>
              <p className="text-gray-600">Discover thousands of quality vehicles from trusted dealers and private sellers.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Sell Your Car</h2>
              <p className="text-gray-600">List your vehicle quickly and reach thousands of potential buyers.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Manage Listings</h2>
              <p className="text-gray-600">Powerful admin tools to manage your automotive marketplace efficiently.</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default HomePage;