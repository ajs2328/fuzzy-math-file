import MultiUserPreferences from '../components/MultiUserPreferences';

export default function Buyer() {
  return (
    <div className='p-8'>
      <h2 className='text-3xl font-bold'>Buyer Dashboard</h2>
      <p className='mt-2'>
        How to Use Fuzzy Matching:
        <ol className='list-decimal ml-5'>
          <li>Enter your search location in the search bar below</li>
          <li>Rank your preferences using the fuzzy sliders (0-10 scale)</li>
          <li>Enable Couples Match and choose a mode: Average, Best Fit, or Conflict-Aware</li>
          <li>Let Fuzzy AI calculate match percentages for each listing</li>
          <li>Use Like/Dislike buttons on photos to teach the AI your taste</li>
        </ol>
      </p>

      <input type='text' placeholder='Enter city, state' className='mt-4 border rounded p-2 w-full' />
      <MultiUserPreferences />
    </div>
  );
}
