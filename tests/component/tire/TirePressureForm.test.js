'using strict'

import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import TirePressureForm from '../../../component/tire/TirePressureForm'

const realFetch = global.fetch

// Spy: answers every request with one row of pressure data and records the requested URLs.
function spyOnFetch() {
    global.fetch = jest.fn().mockResolvedValue({
        json: () => ({
            data: { loadToPsi: 59.38, loadToPsiList: [{ psi: 4, load: 238 }] },
            errors: [ ]
        })
    })

    return global.fetch
}

function enter(container, name, value) {
    fireEvent.change(container.querySelector(`input[name="${name}"]`), { target: { value: value } })
}

async function pressureDataShown(container) {
    await waitFor(() => expect(container.querySelectorAll('#tirePressureData').length).toBe(1))
}

afterEach(() => {
    global.fetch = realFetch
})

describe('component:tire:pressuredform - tire pressure form', () => {

    it('should be div id=tirePressureForm', () => {
        const { container } = render(<TirePressureForm />)

        expect(container.querySelectorAll('#tirePressureForm').length).toBe(1)
    })

    it('should request the load for the entered max_load', async () => {
        const fetchSpy = spyOnFetch()
        const { container } = render(<TirePressureForm />)

        enter(container, 'max_load', '3860')
        fireEvent.click(screen.getByRole('button', { name: 'Get Load' }))

        await pressureDataShown(container)
        expect(fetchSpy).toHaveBeenCalledWith(expect.stringContaining('max_load=3860'))
    })

    it('should request the load for the entered max_psi', async () => {
        const fetchSpy = spyOnFetch()
        const { container } = render(<TirePressureForm />)

        enter(container, 'max_psi', '65')
        fireEvent.click(screen.getByRole('button', { name: 'Get Load' }))

        await pressureDataShown(container)
        expect(fetchSpy).toHaveBeenCalledWith(expect.stringContaining('max_psi=65'))
    })

    it('must click and must accept enter', async () => {
        const fetchSpy = spyOnFetch()
        const { container } = render(<TirePressureForm />)
        const button = screen.getByRole('button', { name: 'Get Load' })

        enter(container, 'max_load', '3860')
        enter(container, 'max_psi', '65')

        fireEvent.click(button)
        await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1))
        await pressureDataShown(container)

        fireEvent.keyDown(button, { keyCode: 13 })
        await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(2))

        expect(fetchSpy).toHaveBeenNthCalledWith(1, '/api/tire/pressure?max_load=3860&max_psi=65')
        expect(fetchSpy).toHaveBeenNthCalledWith(2, '/api/tire/pressure?max_load=3860&max_psi=65')
    })
})
