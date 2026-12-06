import React from 'react';
import { render, screen } from '@testing-library/react';

import Navigation from '../../component/navigation'

describe('component:navigation - rendering', () => {
    it('should render the Home and Tire Pressure links', () => {
        render(<Navigation />)

        expect(screen.getByRole('link', { name: 'Home' }).getAttribute('href')).toBe('/')
        expect(screen.getByRole('link', { name: 'Tire Pressure' })).not.toBeNull()
    })

    it('should be selectable by ID "nav_links"', function() {
        const { container } = render(<Navigation />)

        expect(container.firstChild.id).toBe('nav_links');
    });
})