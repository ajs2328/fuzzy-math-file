import Link from 'next/link';

export default function Home() {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gray-100'>
      <h1 className='text-4xl font-bold'>AI Fuzzy Home Match</h1>
      <p className='text-xl mt-2'>Hello to Fuzzy</p>
      <div className='mt-6 flex space-x-4'>
        <Link href='/buyer'><button className='px-6 py-3 bg-blue-500 text-white rounded'>Buyer</button></Link>
        <Link href='/seller'><button className='px-6 py-3 bg-green-500 text-white rounded'>Seller</button></Link>
        <Link href='/agent'><button className='px-6 py-3 bg-gray-700 text-white rounded'>Agent</button></Link>
      </div>
    </div>
  );
}
