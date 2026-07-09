import * as Toast from '@radix-ui/react-toast';
import { useCallback, useState, useEffect, useRef } from 'react';

export default function To({ children, state }) {
  const [arr, setarr] = useState([]);
  
  // ✅ Use a ref to track if we've already added this toast
  const lastStateRef = useRef(false);

  const cr = useCallback(() => {
    setarr((v) => {
      return [...v, {
        message: children,
        id: Date.now(),
        state: state
      }];
    });
  }, [state, children]);

  const rm = useCallback((id) => {
    setarr((v) => {
      return v.filter((n) => n.id !== id);
    });
  }, []);

  // ✅ FIXED: Only run when 'state' changes, NOT when 'cr' changes
  useEffect(() => {
    if (state && !lastStateRef.current) {
      lastStateRef.current = true;
      cr();
    }
    if (!state) {
      lastStateRef.current = false;
    }
  }, [state]); // ← ONLY 'state' as dependency!

  return (
    <>
      <Toast.Provider duration={5000}>
        {arr.map((item) => (
          <Toast.Root 
            key={item.id} 
            open={true}
            onOpenChange={(v) => {
              if (!v) rm(item.id);
            }}
          >
            <Toast.Description>
              {item.message}
            </Toast.Description>
          </Toast.Root>
        ))}
        <Toast.Viewport />
      </Toast.Provider>
    </>
  );
}