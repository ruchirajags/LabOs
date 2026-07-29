import { useState } from 'react';

const PC_NAMES = Array.from({ length: 30 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `AS/IOIT/Comp/Desk-PC/${num}/922`;
});

const COLS = 6;

function PCIcon({ hasIssue, selected }) {
  const screenColor = hasIssue ? '#FCA5A5' : selected ? '#C4B5FD' : '#BFDBFE';
  const bodyColor = hasIssue ? '#EF4444' : selected ? '#7C3AED' : '#94A3B8';
  return (
    <svg width='36' height='30' viewBox='0 0 36 30' fill='none'>
      <rect x='1' y='1' width='34' height='22' rx='3' fill={screenColor} stroke={bodyColor} strokeWidth='1.5'/>
      <rect x='4' y='4' width='28' height='16' rx='1.5' fill={selected ? '#EDE9FE' : hasIssue ? '#FEE2E2' : '#EFF6FF'}/>
      <rect x='15' y='23' width='6' height='4' rx='1' fill={bodyColor}/>
      <rect x='11' y='27' width='14' height='2.5' rx='1.5' fill={bodyColor}/>
      {hasIssue ? (
        <line x1='14' y1='12' x2='22' y2='12' stroke='#EF4444' strokeWidth='2' strokeLinecap='round'/>
      ) : selected ? (
        <polyline points='12,13 16,17 24,9' stroke='#7C3AED' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' fill='none'/>
      ) : (
        <>
          <line x1='13' y1='9' x2='23' y2='9' stroke='#94A3B8' strokeWidth='1.2' strokeLinecap='round'/>
          <line x1='13' y1='12' x2='21' y2='12' stroke='#94A3B8' strokeWidth='1' strokeLinecap='round'/>
          <line x1='13' y1='15' x2='19' y2='15' stroke='#94A3B8' strokeWidth='1' strokeLinecap='round'/>
        </>
      )}
    </svg>
  );
}

export default function LabMap({ issues, onSelect, selectedPC }) {
  const issueMap = {};
  issues.forEach(issue => {
    if (issue.status === 'open') {
      PC_NAMES.forEach(pc => {
        if (issue.title === pc || issue.title.includes(pc)) {
          issueMap[pc] = (issueMap[pc] || 0) + 1;
        }
      });
    }
  });

  const rows = [];
  for (let i = 0; i < PC_NAMES.length; i += COLS) {
    rows.push(PC_NAMES.slice(i, i + COLS));
  }

  const getShortName = (fullName) => {
    const parts = fullName.split('/');
    return `PC-${parts[4]}`;
  };

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      padding: 20,
      marginBottom: 24,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 8 }}>
            Lab PC Map — Click to Select
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
            Select a PC to auto-fill the issue form below
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          {[
            { color: '#EFF6FF', border: '#94A3B8', label: 'Available' },
            { color: '#EDE9FE', border: '#7C3AED', label: 'Selected' },
            { color: '#FEE2E2', border: '#EF4444', label: 'Has Issue' },
          ].map(l => (
            <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--muted)' }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: l.color, border: `1.5px solid ${l.border}` }}/>
              {l.label}
            </div>
          ))}
        </div>
      </div>

      {/* Instructor desk */}
      <div style={{
        background: 'var(--surface2)',
        border: '1.5px dashed var(--border2)',
        borderRadius: 8,
        padding: '8px 16px',
        textAlign: 'center',
        fontSize: 11,
        fontWeight: 600,
        color: 'var(--muted)',
        letterSpacing: '.08em',
        textTransform: 'uppercase',
        marginBottom: 20,
      }}>
        Instructor Desk
      </div>

      {/* PC rows */}
      {rows.map((row, rowIdx) => (
        <div key={rowIdx}>
          {rowIdx > 0 && (
            <div style={{
              textAlign: 'center',
              fontSize: 10,
              color: 'var(--muted)',
              letterSpacing: '.1em',
              textTransform: 'uppercase',
              margin: '6px 0 12px',
              fontFamily: 'var(--mono)',
            }}>
              — aisle —
            </div>
          )}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: 10,
            marginBottom: 4,
          }}>
            {row.map((pc) => {
              const hasIssue = !!issueMap[pc];
              const isSelected = selectedPC === pc;
              return (
                <div
                  key={pc}
                  onClick={() => onSelect(isSelected ? null : pc)}
                  title={pc}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 5,
                    cursor: 'pointer',
                    padding: '10px 6px 8px',
                    borderRadius: 8,
                    border: `1.5px solid ${isSelected ? 'var(--accent)' : hasIssue ? 'var(--red)' : 'var(--border)'}`,
                    background: isSelected ? 'var(--accent-bg)' : hasIssue ? 'var(--red-bg)' : 'var(--surface)',
                    transition: 'all .15s',
                    position: 'relative',
                    boxShadow: isSelected ? '0 0 0 3px rgba(124,58,237,.12)' : 'none',
                  }}
                >
                  {hasIssue && (
                    <div style={{
                      position: 'absolute',
                      top: -5, right: -5,
                      width: 16, height: 16,
                      background: 'var(--red)',
                      borderRadius: '50%',
                      border: '2px solid white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 8,
                      fontWeight: 800,
                      color: 'white',
                    }}>
                      {issueMap[pc]}
                    </div>
                  )}
                  <PCIcon hasIssue={hasIssue} selected={isSelected} />
                  <div style={{
                    fontSize: 9.5,
                    fontWeight: 600,
                    color: isSelected ? 'var(--accent)' : hasIssue ? 'var(--red)' : 'var(--text2)',
                    textAlign: 'center',
                    lineHeight: 1.3,
                    fontFamily: 'var(--mono)',
                  }}>
                    {getShortName(pc)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Selected bar */}
      {selectedPC && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 14px',
          background: 'var(--accent-bg)',
          border: '1.5px solid var(--accent)',
          borderRadius: 8,
          marginTop: 14,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>{selectedPC}</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 1 }}>Issue form auto-filled below</div>
          </div>
          <button
            onClick={() => onSelect(null)}
            style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 13, padding: '2px 6px', borderRadius: 4 }}
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

export { PC_NAMES };
