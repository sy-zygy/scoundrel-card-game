"""Exercise the player against a controllable Screen Wake Lock implementation.
This tests lifecycle and permission handling, not device power management.
"""
def check_wake(p):
 p.evaluate("""()=>{
   const locks=[],calls=[];
   const fake={
     mode:'grant',locks,calls,
     async request(type){
       if(type!=='screen')throw Error('unexpected lock type');
       calls.push(type);
       if(fake.mode==='deny')throw new DOMException('test denial','NotAllowedError');
       if(fake.mode==='defer')await new Promise(ok=>{fake.resolve=ok});
       const lock=new EventTarget();
       lock.released=false;
       lock.release=async()=>{
         lock.released=true;
         lock.dispatchEvent(new Event('release'));
       };
       locks.push(lock);
       return lock
     }
   };
   Object.defineProperty(navigator,'wakeLock',{configurable:true,value:fake});
   window.fake=fake;
 }""")
 p.evaluate('jump(60)')
 p.locator('#full').click()
 p.wait_for_function('cinema')
 assert p.evaluate('!playing&&!screenLock&&fake.calls.length===0')
 p.locator('#play').click()
 p.wait_for_function('!!screenLock')
 assert p.evaluate("fake.locks.length===1&&fake.calls[0]==='screen'")
 p.keyboard.press('k')
 p.wait_for_function('!screenLock&&fake.locks[0].released')
 p.keyboard.press('k')
 p.wait_for_function('!!screenLock')
 p.evaluate("""()=>{
   Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'});
   document.dispatchEvent(new Event('visibilitychange'))
 }""")
 p.wait_for_function('!screenLock&&fake.locks[1].released')
 p.evaluate("""()=>{
   delete document.visibilityState;document.dispatchEvent(new Event('visibilitychange'))
 }""")
 p.wait_for_function('!!screenLock')
 p.keyboard.press('f')
 p.wait_for_function('!cinema&&!screenLock')
 assert p.evaluate('playing&&fake.locks.every(l=>l.released)')
 # Simulate late permission after exiting the fullscreen fallback.
 p.evaluate("fake.mode='defer';pseudo=true;syncFull()")
 p.wait_for_function('requestPending')
 p.evaluate('pseudo=false;syncFull();fake.resolve()')
 p.wait_for_function('!requestPending')
 assert p.evaluate('!screenLock&&fake.locks.every(l=>l.released)')
 p.evaluate("fake.mode='deny';pseudo=true;syncFull()")
 p.wait_for_function('!requestPending')
 assert p.evaluate('playing&&!screenLock&&!snd.paused')
 p.evaluate("fake.mode='grant';window.dispatchEvent(new Event('focus'))")
 p.wait_for_function('!!screenLock')
 p.evaluate('jump(duration-.25)')
 p.wait_for_function('!playing&&!screenLock')
 assert p.evaluate('fake.locks.every(l=>l.released)')
 p.evaluate('pseudo=false;syncFull();delete navigator.wakeLock;delete window.fake')
 print('PASS wake lock lifecycle, late permissions and denial')
