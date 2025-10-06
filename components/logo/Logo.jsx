export default function Logo({
    logo = "https://upload.wikimedia.org/wikipedia/id/thumb/d/d8/Lambang_Partai_Demokrasi_Indonesia_Perjuangan.svg/1061px-Lambang_Partai_Demokrasi_Indonesia_Perjuangan.svg.png",
}) {
    return <div>
        <img src={logo} alt={partai} className="rounded-full size-10" />
    </div>
}