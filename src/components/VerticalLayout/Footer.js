import React from "react"
import { Container, Row, Col } from "reactstrap"
import logoDark from "../../assets/images/boot.png"

const Footer = () => {
  return (
    <React.Fragment>
      <footer className="footer">
        <Container fluid={true} style={{textAlign:'left'}}>
          <Row >
            <Col sm={2} style={{marginLeft:'20px'}}>
            <h4><img src={logoDark} alt="" height="37" />Bootstrap </h4>
            <p style={{color:'#6C757D',fontSize:'15px'}}>Designed and built with all the love in the
            world by the Bootstrap team with the help of our contributors.
Code licensed MIT, docs CC BY 3.0.
Currently v5.0.2.
Analytics by Fathom. </p>
            </Col>
            <Col sm={2} style={{marginLeft:'90px'}}>
            <b style={{fontSize:'25px'}}>Links</b>
            <p style={{fontSize:'17px'}}>Home</p>
            <p style={{fontSize:'17px'}}>Docs</p>
            <p style={{fontSize:'17px'}}>Examples</p>
            <p style={{fontSize:'17px'}}>Themes</p>
            <p style={{fontSize:'17px'}}>Blog</p>
            <p style={{fontSize:'17px'}}>Swag Store</p>

            </Col>
            <Col sm={2} style={{marginRight:'40px'}}>
            <b style={{fontSize:'25px'}}>Guides</b>
            <p style={{fontSize:'17px'}}>Getting started</p>
            <p style={{fontSize:'17px'}}>Starter template</p>
            <p style={{fontSize:'17px'}}>Webpack</p>
            <p style={{fontSize:'17px'}}>Parcel</p>
            
            </Col>
            <Col sm={2}>
            <b style={{fontSize:'25px'}}>Projects</b>
            <p style={{fontSize:'17px'}}>Bootstrap 5 </p>
            <p style={{fontSize:'17px'}}>Bootstrap 4</p>
            <p style={{fontSize:'17px'}}>Icons</p>
            <p style={{fontSize:'17px'}}>RFS</p>
            <p style={{fontSize:'17px'}}>npm starter</p>
             
            
            </Col>
            <Col sm={2}>
            <b style={{fontSize:'25px'}}>Community</b>
            <p style={{fontSize:'17px'}}>Issues</p>
            <p style={{fontSize:'17px'}}>Discussions</p>
            <p style={{fontSize:'17px'}}>Corporate sponsors</p>
            <p style={{fontSize:'17px'}}>Open Collective</p>
            <p style={{fontSize:'17px'}}>Stack Overflow</p>
            
            </Col>

          </Row>
        </Container>
      </footer>
    </React.Fragment>
  )
}

export default Footer