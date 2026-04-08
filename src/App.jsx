import React from "react"

class App extends React.Component {
    constructor() {
        super()
        this.state = {
            name: "",
            break: 5,
            session: 25,
            timer: "25:00",
            timeLeft: 25 * 60,
            isRunning: false,
          
        }
        this.breakDecrement = this.breakDecrement.bind(this)
        this.breakIncrement = this.breakIncrement.bind(this)
        this.sessionDecrement = this.sessionDecrement.bind(this)
        this.sessionIncrement = this.sessionIncrement.bind(this)

        this.playButton = this.playButton.bind(this)
        this.pauseButton = this.pauseButton.bind(this)
        this.repeatButton = this.repeatButton.bind(this)
    }

    // formatTime = (timeInSeconds: number) => {
    //     const minutes = Math.floor(timeInSeconds / 60)
    //     const seconds = timeInSeconds % 60
    //     return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
    //   }

    breakDecrement(e) {
       
        if(this.state.break > 0) {
           return this.setState({
            ...this.state,
            break: this.state.break - 1
           })
        }
    }

    breakIncrement(e) {
         console.log(this.state)
        if(this.state.break < 60 && this.state.break < 5) {
            return this.setState({
             ...this.state,
             break: this.state.break + 1
            })     
    }
  
}

    sessionDecrement(e) {
        
        const timerSetting = document.getElementById("timer-txt")
        if(this.state.session > 0 ) {
            
            return this.setState({
             ...this.state,
             session: this.state.session - 1,
             timeLeft: this.state.timeLeft - 1 * 60,
            //  timer: this.state.timer 
            })
        }
       
    }

    sessionIncrement(e) {
        
        if(this.state.session >= 0 && this.state.session < 25) {
            return this.setState({
             ...this.state,
             session: this.state.session + 1,
             timeLeft: this.state.timeLeft + 1 * 60,
            //  timer: this.state.timer + 1
            
            })
        }
      
    }

    

    playButton(e) {
        this.state.isRunning = true 
        if(this.state.session === 0) {
            
        }
      
    }

    pauseButton() {
        this.state.isRunning = false
       
    }

    repeatButton() {
        this.state.isRunning = true
        
    }

    

    render() {
        console.log(this.state)
        return (
            <>
            <div  id="backGround"></div>
                <div id="containerBox">

                    <h1>25 + 5 Clock</h1>

                    <div id="break">
                        <div id="break-container">
                            <div id="break-label" >Break Length</div>
                            <div id="break-buttons">
                                <button id="break-decrement" onClick={this.breakDecrement}>⬇️</button>
                                <h3 id="break-txt">{this.state.break}</h3>
                                <button id="break-increment" onClick={this.breakIncrement}>⬆️</button>
                            </div>
                        </div>

                        <div id="session-container">
                            <div id="session-label">Session Length</div>

                            <div id="session-buttons">
                                <button id="session-decrement" onClick={this.sessionDecrement}>⬇️</button>
                                <h3 id="session-txt">{this.state.session}</h3>
                                <button id="session-increment" onClick={this.sessionIncrement}>⬆️</button>
                            </div>
                        </div>
                    </div>

                    <div id="session-timer-container">
                        <div id="session-timer-box">
                            <div id="session-timer">Session</div>
                            <h2 id="timer-txt">{this.state.timer}</h2>
                        </div>

                        <footer><div id="spin">&copy;</div><div id="snap">SNAPBACK PRODUCTIONS</div></footer>
                    </div>

                    <div id="button-container">
                        <button id="play" onClick={this.playButton}>▶️
                        <audio src="./sound/Alarm-clock- sound.mp3"></audio>    
                        </button>
                        <button id="pause" onClick={this.pauseButton}>⏸️</button>
                        <button id="repeat" onClick={this.repeatButton}>🔁</button>
                    </div>


                </div>



                

            </>
        )
    }

}

export default App