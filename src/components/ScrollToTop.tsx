/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';

interface ScrollToTopProps {
  page: string;
}

export default function ScrollToTop({ page }: ScrollToTopProps) {
  useEffect(() => {
    // Scroll instantly to the top upon route/page modification
    window.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  }, [page]);

  return null;
}
