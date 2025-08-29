function FareResults({ results }) {
  if (!results) return null;

  return (
    <div className="fare-results">
      <h2>Fare Comparison Results</h2>
      <ul>
        {Object.entries(results).map(([service, price]) => (
          <li key={service}>
            <strong>{service}:</strong> {price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FareResults;
