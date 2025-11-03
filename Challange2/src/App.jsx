import React, { Component } from 'react';

class App extends Component {
  render() {
    return (
      <div className="main h-[100vh] max-w-[100%] bg-black">

      <header className='text-white text-[2rem] flex justify-between items-center px-6 w-full h-[4rem] bg-blue-900'>
        <nav className='flex justify-center items-center gap-6'>
          <h2>Home</h2>
          <h2>About</h2>
          <h2>Product</h2>
          <h2>Contact</h2>
        </nav>
        <div className="login">
          <button className='text-emerald-500 bg-white px-3 py-1 rounded-2xl'>Login</button>
        </div>
      </header>
      <div className="hero">
      <aside></aside>
      <section></section>
      <footer></footer>
      </div>
      </div>
    );
  }
}

export default App;
