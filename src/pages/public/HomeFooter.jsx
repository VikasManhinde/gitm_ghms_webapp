import "./HomeFooter.css";

export default function HomeFooter() {
  return (
    <footer className="home-footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-grid">
          
        </div> 
         
         {/* Footer Bottom */}
         <div className="footer-bottom-wrapper">
           {/* Footer Bottom 1 */}
           <div className="footer-bottom">
             <p className="footer-copyright">
                Project Guide : Dr. P. V. Oak
             </p>
             <p className="footer-credits">
                <a href="https://www.linkedin.com/in/vikas-manhinde-a94282320/">
              <strong> System Design &amp; Development : Mr. Vikas Manhinde</strong>
             </a>
             </p>
           </div>
 
           {/* Footer Bottom 2*/}
           <div className="footer-bottom">
             <p className="footer-copyright">
               &copy; {new Date().getFullYear()} Guest House Management System. All rights reserved.
             </p>
             <p className="footer-credits">
               Developed for GHARDA INSTITUTE OF TECHNOLOGY &amp; MANAGEMENT
             </p>
           </div>
         </div>




      </div>
    </footer>
  );
}