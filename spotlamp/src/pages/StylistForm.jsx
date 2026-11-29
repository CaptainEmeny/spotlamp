import Card from "../components/Card.jsx"

export default function StylistForm() {
  return (
    <>
      <div className="container">
        <Card styleNames={`mx-auto p-2`}>
          <div className="box">
            <div className="text-lg">Stylist Registration</div>

            <input className="border input-control" type="text" placeholder="Salon Name" />
            <input className="border input-control" type="text" placeholder="Location" />
            <input className="border input-control" type="email" placeholder="E-mail" />
            <input className="border input-control" type="password" placeholder="Password" />
            <input className="border input-control" type="password" placeholder="Confirm Password" />
            <textarea className="border big-input" type="text" placeholder="Specialties" />
            <textarea className="border big-input" type="text" placeholder="Bio" />
            <button className="btn btn-lg btn-blue border rounded-xl">Register</button>
          </div>
        </Card>
      </div>
    </>
  );
}
