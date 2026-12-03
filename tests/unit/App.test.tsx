import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '../../src/App';

describe('App', () => {
    it('muestra el placeholder Por desarrollar', () => {
        render(<App />);
        expect(screen.getByText('Por desarrollar')).toBeInTheDocument();
    });
});
