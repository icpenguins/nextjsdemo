'using strict'

import { render, waitFor } from '@testing-library/react'
import TirePressureData from '../../../component/tire/TirePressureData'

const realFetch = global.fetch

// Stub: answers every request with the given API response body.
function stubFetch(body) {
    global.fetch = jest.fn().mockResolvedValue({
        json: () => body
    })
}

function tireInfo() {
    return {
        get_data: true,
        max_load: 3860,
        max_psi: 65
    }
}

afterEach(() => {
    global.fetch = realFetch
})

describe('component:tire:pressuredata - tire pressure data error ID', () => {
    it('should be div id=tirePressureError', async () => {
        stubFetch({
            data: { },
            errors: [{
                details: 'mock error',
                status: 400,
                title: 'Error'
            }]
        })

        const { container } = render(<TirePressureData info={tireInfo()} />)

        await waitFor(() => expect(container.querySelectorAll('#tirePressureError').length).toBe(1))
    })
})

describe('component:tire:pressuredata - tire pressure data supports more than one error', () => {
    it('should have two error rows', async () => {
        stubFetch({
            data: { },
            errors: [{
                details: 'mock error',
                status: 400,
                title: 'Error'
            }, {
                details: 'mock error 2',
                status: 500,
                title: 'Error2'
            }]
        })

        const { container } = render(<TirePressureData info={tireInfo()} />)

        await waitFor(() => expect(container.querySelectorAll('#tirePressureError .tirePressureRow').length).toBe(2))
    })
})


describe('component:tire:pressuredata - tire pressure data component result', () => {
    it('should be div id=tirePressureData and the table should have 7 rows', async () => {
        stubFetch({
            data: {
                "loadToPsi": 59.38,
                "loadToPsiList": [
                    {
                        "psi": 4,
                        "load": 238
                      },
                      {
                        "psi": 5,
                        "load": 297
                      },
                      {
                        "psi": 6,
                        "load": 356
                      },
                      {
                        "psi": 7,
                        "load": 416
                      },
                      {
                        "psi": 8,
                        "load": 475
                      },
                      {
                        "psi": 9,
                        "load": 534
                      },
                      {
                        "psi": 10,
                        "load": 594
                      }
                ]
            },
            errors: [ ]
        })

        const { container } = render(<TirePressureData info={tireInfo()} />)

        await waitFor(() => expect(container.querySelectorAll('#tirePressureData').length).toBe(1))
        expect(container.querySelectorAll('.tirePressureBody .tirePressureRow').length).toBe(7)
    })

    it('should request the pressure API with the max load and max PSI', async () => {
        stubFetch({
            data: { loadToPsi: 59.38, loadToPsiList: [{ psi: 4, load: 238 }] },
            errors: [ ]
        })

        const { container } = render(<TirePressureData info={tireInfo()} />)

        await waitFor(() => expect(container.querySelectorAll('#tirePressureData').length).toBe(1))
        expect(global.fetch).toHaveBeenCalledTimes(1)
        expect(global.fetch).toHaveBeenCalledWith('/api/tire/pressure?max_load=3860&max_psi=65')
    })
})
