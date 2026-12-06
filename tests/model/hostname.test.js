'using strict'

import { render } from '@testing-library/react'

import HostName from '../../model/hostname';

// Stub: the machine's name is replaced so the test gives the same result on every host.
jest.mock('os', () => ({
    ...jest.requireActual('os'),
    hostname: () => 'test-host'
}))

test('should render the host name from the initial props', async () => {
    const props = await HostName.getInitialProps()

    const { container } = render(<HostName { ...props }/>)

    expect(container.textContent).toBe('test-host')
});