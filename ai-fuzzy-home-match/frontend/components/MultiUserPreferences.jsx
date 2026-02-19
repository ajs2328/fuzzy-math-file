export default function MultiUserPreferences() {
  return (
    <div className='mt-6'>
      <h3 className='text-xl font-semibold'>Rank Your Preferences</h3>
      <p className='text-sm text-gray-500'>Use sliders from 0-10. Couples Match optional.</p>

      <label>Bedrooms</label>
      <input type='range' min='0' max='10' className='w-full' />

      <label>Bathrooms</label>
      <input type='range' min='0' max='10' className='w-full' />

      <label>Price</label>
      <input type='range' min='0' max='10' className='w-full' />
    </div>
  );
}
