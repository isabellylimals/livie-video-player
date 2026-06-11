'use client';

interface FilterControlsProps {
  currentFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = [
  { id: 'normal', name: 'Sem Filtro', style: 'none' },
  { id: 'red', name: 'Tom Vermelho', style: 'sepia(1) saturate(5) hue-rotate(-10deg)' },
  { id: 'blue', name: 'Tom Azul', style: 'sepia(1) saturate(8) hue-rotate(180deg)' },
  { id: 'green', name: 'Tom Verde', style: 'sepia(1) saturate(6) hue-rotate(80deg)' },
  { id: 'grayscale', name: 'Tom Cinza', style: 'grayscale(1)' },
];

export default function FilterControls({ currentFilter, onFilterChange }: FilterControlsProps) {
  return (
    <div className="filter-container" style={{
      display: 'flex',
      justifyContent: 'center',
      gap: '12px',
      marginBottom: '20px',
      flexWrap: 'wrap',
    }}>
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          style={{
            background: currentFilter === filter.id 
              ? 'linear-gradient(135deg, #FF6B9D, #FF3388)' 
              : 'rgba(255, 255, 255, 0.2)',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '30px',
            color: currentFilter === filter.id ? 'white' : '#FF6B9D',
            fontSize: '12px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(4px)',
          }}
          onMouseEnter={(e) => {
            if (currentFilter !== filter.id) {
              e.currentTarget.style.background = 'rgba(255, 107, 157, 0.3)';
            }
          }}
          onMouseLeave={(e) => {
            if (currentFilter !== filter.id) {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            }
          }}
        >
          {filter.name}
        </button>
      ))}
    </div>
  );
}