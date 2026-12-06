import React from 'react'
import api01 from '/rds/01rdspostgresql.png' 
import api02 from '/rds/02rdspostgresql.png' 
import api03 from '/rds/03rdspostgresql.png' 
import api04 from '/rds/04rdspostgresql.png' 
import api05 from '/rds/05rdspostgresql.png' 
import api06 from '/rds/06rdspostgresql.png' 
import api07 from '/rds/07rdspostgresql.png' 
import api08 from '/rds/08rdspostgresql.png'
import api09 from '/rds/09rdspostgresql.png'
import api10 from '/rds/10rdspostgresql.png'
import api11 from '/rds/11rdspostgresql.png'
import api12 from '/rds/12rdspostgresql.png'
import api13 from '/rds/13rdspostgresql.png'
import api14 from '/rds/14rdspostgresql.png'
import api15 from '/rds/15rdspostgresql.png'
import api16 from '/rds/16rdspostgresql.png'
import api17 from '/rds/17rdspostgresql.png'
import api18 from '/rds/18rdspostgresql.png'
import api19 from '/rds/19rdspostgresql.png'
import api20 from '/rds/20rdspostgresql.png'
import api22 from '/rds/22rdspostgresql.png'
import api23 from '/rds/23rdspostgresql.png'

function Awsrdspostgresql() {
  return (
           <div className='bg-[#f2f6f8]'>

      <div className='mx-auto max-w-7xl px-2 sm:px-6 lg:px-8'>
         <div class="grid  grid-cols-1 md:grid-cols-2 gap-4 pb-8 ">

        <div style={{backgroundColor:'#fff', borderWidth:1, borderRadius:5,marginTop:15,marginLeft:5, marginRight:5, borderColor:'#cae4f1', padding:20}}> 
          <img src={api01} alt="EC2 Step 1" className="rounded-xl mb-4" />
         <h5 className="text-xl md:text-2xl font-bold text-gray-800 mt-8 mb-5 pb-2 border-b">Connect to AWS RDS PostgreSQL Using pgAdmin 4 – Step-by-Step Beginner Guide</h5>
             <p><b>Step 1: Open AWS Management Console</b><br></br></p>
             <p>Log in to your AWS account.<br></br>.</p>
               <img src={api02} alt="EC2 Step 1" className="rounded-xl mb-4" />
               <p>Search for RDS.<br></br>Select Aurora and RDS</p>
                  <img src={api03} alt="EC2 Step 1" className="rounded-xl mb-4" />
          <p><b>Step 2: Create an RDS Database</b><br></br></p>
          <p>Navigate to Databases.</p>
             <img src={api04} alt="EC2 Step 1" className="rounded-xl mb-4" />
             <p>

Click Create database. <br></br>

Select Full configuration.</p>
                <img src={api05} alt="EC2 Step 1" className="rounded-xl mb-4" />
<p><b>Step 3: Configure PostgreSQL</b><br></br></p>
          <p>Select PostgreSQL as the database engine.</p>
             <img src={api06} alt="EC2 Step 1" className="rounded-xl mb-4" />
       <p>Choose the engine version. <br></br>

Enter the DB instance identifier.<br></br>

Configure master username and password.</p>
   <img src={api08} alt="EC2 Step 1" className="rounded-xl mb-4" />
<p><b>Step 4: Configure Instance and Storage</b><br></br></p>
          <p>Select the DB instance class. <br></br>
          Choose General Purpose SSD (gp2).<br></br>
Configure allocated storage.
          </p>
             <img src={api09} alt="EC2 Step 1" className="rounded-xl mb-4" />
<p><b>Step 5: Configure Connectivity</b><br></br></p>
<p>Select your VPC. <br></br>
Enable Public Access.<br></br> Select VPC security group.<br></br>Configure PostgreSQL inbound access on port 5432. </p>
   <img src={api10} alt="EC2 Step 1" className="rounded-xl mb-4" />
      

      </div>
      <div style={{backgroundColor:'#fff', borderWidth:1, borderRadius:5,marginTop:15,marginLeft:5, marginRight:5, borderColor:'#cae4f1', padding:20}}> 
       
       
<p><b>Step 6: Configure Monitoring</b><br></br></p>
          <p>Review Existing VPC & Capacity reservations <br></br></p>
        
             <img src={api11} alt="EC2 Step 1" className="rounded-xl mb-4" />

                     <p><b>Step 7: Review and Create Database.</b><br></br></p>
              <img src={api12} alt="EC2 Step 1" className="rounded-xl mb-4" />
       <p>Click Create database.<br></br></p>
                   <img src={api13} alt="EC2 Step 1" className="rounded-xl mb-4" />
                 <p>Wait until the database status becomes Available.<br></br></p>   
                   <img src={api14} alt="EC2 Step 1" className="rounded-xl mb-4" />
                     <img src={api15} alt="EC2 Step 1" className="rounded-xl mb-4" />


<p><b>Step 8: Get AWS RDS Connection Details</b><br></br></p>
<p>Open your newly created database.<br></br>

Navigate to Connectivity & security.<br></br>

Under Connection details, select PSQL (Windows).<br></br>

Check connection steps<br></br>

Note the PostgreSQL connection details, including the endpoint, database name, username and port. </p>
   <img src={api16} alt="EC2 Step 1" className="rounded-xl mb-4" />
<p><b>Step 9: Open pgAdmin 4</b><br></br></p>
<p>Open pgAdmin on your local computer.<br></br></p>
   <img src={api17} alt="EC2 Step 1" className="rounded-xl mb-4" />
<p>Right-click Servers & Select Register → Server.<br></br></p>
<img src={api18} alt="EC2 Step 1" className="rounded-xl mb-4" />
<p><b>Step 10: Configure pgAdmin Connection</b><br></br></p>
<p>Under General, enter the server name: RDS-LocalPC.</p>
<img src={api19} alt="EC2 Step 1" className="rounded-xl mb-4" />

<p><b>Step 11: Open the Connection tab.</b></p>
<p>Enter the AWS RDS endpoint.</p>

<p>Enter port 5432.</p>

<p>Enter the maintenance database name.</p>

<p>Enter the master username and password.</p>
<img src={api20} alt="EC2 Step 1" className="rounded-xl mb-4" />
<p>Click Save.</p>
<p><b>Step 12: Verify Database Connection</b></p>
<p>Expand Databases → postgres → Schemas → public.</p>
<p>Right-click Tables and select Refresh.</p>
<img src={api22} alt="EC2 Step 1" className="rounded-xl mb-4" />
<p>Open Query Tool and enter your SQL query.</p>
<img src={api23} alt="EC2 Step 1" className="rounded-xl mb-4" />
      </div>
      </div>
      </div>
      </div>
  )
}

export default Awsrdspostgresql
