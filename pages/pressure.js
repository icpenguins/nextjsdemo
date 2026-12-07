import React from 'react'
import Head from 'next/head'
import TirePressureForm from '../component/tire/TirePressureForm'

export default class TirePressure extends React.Component {
    render() {
        return (
            <div>
                <Head>
                    <title>Tire Information | Pressure</title>
                    <meta property="og:title" content="Tire Information | Pressure" key="og:title" />
                </Head>
                <div className="jumbotron">
                    <h1>Tire Load</h1>
                    <p>Find out how much load your tire can handle given the pounds per square inch (PSI).</p>
                </div>

                <div style={{marginTop: 20, marginRight: 10, marginLeft: 10}}>
                    <TirePressureForm />
                </div>
            </div>
        )
    }
}
